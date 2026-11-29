import { test, expect } from "@playwright/test";
import { openOsStatus } from "./support/open-os-status";

const protocol = "OS-2026-QATEST";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(({ code }) => {
    localStorage.setItem("pdt_os_records_v1", JSON.stringify([{
      protocol: code, createdAt: "2026-11-29T00:00:00Z", name: "Cliente QA",
      equipment: "Notebook QA", brandModel: "", problem: "Sem imagem na tela",
      mode: "visita", city: "Curitiba", neighborhood: "Portão", reference: "",
      preferredWindow: "", acceptedTerms: true, terms: [], message: `Código: ${code}`,
      status: "aberta", history: [],
    }]));
  }, { code: protocol });
});

async function lookup(page: import("@playwright/test").Page) {
  await openOsStatus(page);
  await page.locator("#os-input").fill(protocol);
  await page.locator("#os-consent").click();
  await expect(page.locator("#os-consent")).toBeChecked();
  await page.getByRole("button", { name: "Consultar", exact: true }).click();
}

test("consulta oficial vazia oferece comprovante local sem afirmar status confirmado", async ({ page }) => {
  await page.route("**/rest/v1/rpc/get_service_order_status", (route) => route.fulfill({ json: [] }));
  await lookup(page);
  await expect(page.getByTestId("os-local-record")).toBeVisible();
  await page.getByRole("link", { name: "Consultar registro da O.S.", exact: true }).click();
  await expect(page.getByTestId("consultar-os-protocol")).toHaveText(protocol);
  await expect(page.getByTestId("consultar-os-equipment")).toContainText("Notebook QA");
});

test("consulta oficial indisponível mantém erro e oferece comprovante local", async ({ page }) => {
  await page.route("**/rest/v1/rpc/get_service_order_status", (route) => route.fulfill({ status: 503, json: { message: "Unavailable" } }));
  await lookup(page);
  await expect(page.getByRole("alert")).toContainText("Não foi possível consultar agora");
  await expect(page.getByTestId("os-local-record")).toBeVisible();
});

test("resultado oficial prevalece sobre comprovante local inclusive em O.S. concluída", async ({ page }) => {
  await page.route("**/rest/v1/rpc/get_service_order_status", (route) => route.fulfill({ json: [{
    protocol, service: "Informática", equipment: "Notebook oficial", city: "Curitiba",
    neighborhood: "Portão", status: "concluido", public_note: "Serviço entregue",
    eta_date: null, created_at: "2026-11-20T00:00:00Z", updated_at: "2026-11-29T00:00:00Z",
  }] }));
  await lookup(page);
  await expect(page.locator("p").filter({ hasText: "Serviço entregue" })).toBeVisible();
  await expect(page.getByTestId("os-local-record")).toHaveCount(0);
});

test("comprovante local não contorna consentimento nem consulta por celular", async ({ page }) => {
  let calls = 0;
  await page.route("**/rest/v1/rpc/get_service_order*", (route) => {
    calls++;
    return route.fulfill({ json: [] });
  });
  await openOsStatus(page);
  await page.locator("#os-input").fill(protocol);
  await page.getByRole("button", { name: "Consultar", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Marque a autorização");
  expect(calls).toBe(0);
  await expect(page.getByTestId("os-local-record")).toHaveCount(0);
  await page.goto("/status-os?tel=41999990000");
  await expect.poll(() => new URL(page.url()).searchParams.has("tel")).toBe(false);
  await expect(page.locator("#os-input")).toHaveValue("");
  await expect(page.getByRole("tab", { name: "Meu celular", exact: true })).toHaveCount(0);
  await page.locator("#os-consent").click();
  await page.getByRole("button", { name: "Consultar", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Número de OS inválido");
  expect(calls).toBe(0);
  await expect(page.locator("[data-os-result]")).toHaveCount(0);
  await expect(page.getByTestId("os-local-record")).toHaveCount(0);
});
