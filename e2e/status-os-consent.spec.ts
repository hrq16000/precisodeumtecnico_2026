import { test, expect, type Page } from "@playwright/test";
import { openOsStatus } from "./support/open-os-status";

/** Consulta pública apenas por protocolo; nenhum RPC sem consentimento.
 * Há cobertura de mobile, tablet e desktop. Todos os RPCs são simulados.
 */
const VIEWPORTS = [
  { name: "mobile", size: { width: 390, height: 844 } },
  { name: "tablet", size: { width: 768, height: 900 } },
  { name: "desktop", size: { width: 1440, height: 900 } },
];
const protocol = "OS-2026-0001";
const result = {
  protocol, service: "Informática", equipment: "Notebook QA",
  city: "Curitiba", neighborhood: "Portão", status: "concluido",
  public_note: "Serviço concluído QA", eta_date: null,
  created_at: "2026-11-20T00:00:00Z", updated_at: "2026-11-29T00:00:00Z",
};

async function mockLookups(page: Page) {
  const calls: string[] = [];
  await page.route("**/rest/v1/rpc/get_service_order*", (route) => {
    calls.push(new URL(route.request().url()).pathname);
    return route.fulfill({ json: [result] });
  });
  return calls;
}

for (const vp of VIEWPORTS) {
  test.describe(`status-os consent — ${vp.name}`, () => {
    test.use({ viewport: vp.size });

    test("bloqueia consulta sem aceite e não emite requisição", async ({ page }) => {
      const calls = await mockLookups(page);
      await openOsStatus(page);
      await expect(page.locator("#os-consent")).not.toBeChecked();
      await page.fill("#os-input", protocol);
      await page.getByRole("button", { name: /consultar/i }).click();
      await expect(page.getByRole("alert")).toContainText(/autoriza/i);
      expect(calls).toEqual([]);
      await expect(page.locator("[data-os-result]")).toHaveCount(0);
      await expect(page.getByTestId("os-local-record")).toHaveCount(0);
    });

    test("libera consulta por protocolo após aceite e permite descartar", async ({ page }) => {
      const calls = await mockLookups(page);
      await openOsStatus(page);
      await page.locator("#os-consent").click();
      await expect(page.locator("#os-consent")).toBeChecked();
      await page.fill("#os-input", protocol);
      await page.getByRole("button", { name: /consultar/i }).click();
      await expect(page.locator("[data-os-result]")).toContainText("Serviço concluído QA");
      const reviewLink = page.getByRole("link", {
  name: "Reenviar link de avaliação",
});
      await expect(reviewLink).toBeVisible();
      const reviewHref = await reviewLink.getAttribute("href");
      const reviewUrl = new URL(reviewHref!);
      expect(reviewUrl.pathname).toBe("/avaliar");
      expect(reviewUrl.searchParams.get("os")).toBe(protocol);
      expect(reviewUrl.searchParams.get("utm_medium")).toBe("review_request");
      expect(reviewUrl.searchParams.get("utm_campaign")).toBe("status_os");
      expect(calls).toEqual(["/rest/v1/rpc/get_service_order_status"]);
      await expect(page).toHaveURL(/os=OS-2026-0001/);
      expect(await page.evaluate(() => localStorage.getItem("pdt_os_lookup_consent_v1"))).toBe("granted");

      await page.getByRole("button", { name: /descartar consulta/i }).click();
      await expect(page.locator("#os-consent")).not.toBeChecked();
      await expect(page.locator("#os-input")).toHaveValue("");
      await expect(page.locator("[data-os-result]")).toHaveCount(0);
      await expect.poll(() => new URL(page.url()).searchParams.has("os")).toBe(false);
      expect(await page.evaluate(() => localStorage.getItem("pdt_os_lookup_consent_v1"))).toBeNull();
    });

    test("link legado por telefone não consulta, mesmo com aceite anterior", async ({ page }) => {
      const calls = await mockLookups(page);
      await page.addInitScript(() => localStorage.setItem("pdt_os_lookup_consent_v1", "granted"));
      await openOsStatus(page, "/status-os?tel=41999990000&utm_source=qa");
      await expect.poll(() => new URL(page.url()).searchParams.has("tel")).toBe(false);
      expect(new URL(page.url()).searchParams.get("utm_source")).toBe("qa");
      await expect(page.getByRole("tab", { name: /celular/i })).toHaveCount(0);
      await expect(page.locator("#os-input")).toHaveValue("");
      await expect(page.locator("#os-consent")).toBeChecked();
      await page.getByRole("button", { name: "Consultar", exact: true }).click();
      await expect(page.getByRole("alert")).toContainText("Número de OS inválido");
      expect(calls).toEqual([]);
      await expect(page.locator("[data-os-result]")).toHaveCount(0);
      await expect(page.getByTestId("os-local-record")).toHaveCount(0);
    });
  });
}

test("revogação durante consulta impede reaparecimento do resultado", async ({ page }) => {
  let release!: () => void;
  let started!: () => void;
  const waitForRelease = new Promise<void>((resolve) => { release = resolve; });
  const waitForRequest = new Promise<void>((resolve) => { started = resolve; });
  await page.route("**/rest/v1/rpc/get_service_order_status", async (route) => {
    started();
    await waitForRelease;
    await route.fulfill({ json: [result] });
  });
  await openOsStatus(page);
  await page.locator("#os-consent").click();
  await page.fill("#os-input", protocol);
  await page.getByRole("button", { name: "Consultar", exact: true }).click();
  await waitForRequest;
  await page.locator("#os-consent").click();
  await expect(page.locator("#os-consent")).not.toBeChecked();
  const response = page.waitForResponse((r) => r.url().includes("/rpc/get_service_order_status"));
  release();
  await (await response).finished();
  // Aguarde a entrega da resposta e a renderização, não apenas o início HTTP.
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  await expect(page.getByRole("button", { name: "Consultar", exact: true })).toBeEnabled();
  await expect(page.locator("[data-os-result]")).toHaveCount(0);
  await expect(page.getByTestId("os-local-record")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("pdt_os_lookup_consent_v1"))).toBe("denied");
});

test.describe("status-os SSR sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("mantém conteúdo visível, mas não habilita consulta antes da hidratação", async ({ page }) => {
    await page.goto("/status-os", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "Status da Ordem de Serviço" })).toBeVisible();
    await expect(page.locator("#os-input")).toBeDisabled();
    await expect(page.locator("#os-consent")).toBeDisabled();
    await expect(page.getByRole("button", { name: "Consultar", exact: true })).toBeDisabled();
  });
});
