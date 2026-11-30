import { test, expect } from "@playwright/test";
import { suppressLocationPrompt } from "./utils/triage";

/**
 * Rodada 4J — Pré-seleção de contexto no deep-link #agendamento.
 * O contexto é gravado em sessionStorage (pdt_triage_deeplink_v1) e no
 * rascunho do wizard (pdt_triage_draft_v1), sem inventar cidade/bairro.
 */

test("deep-link pré-seleciona equipamento/sintoma pela rota do cluster", async ({ page }) => {
  await suppressLocationPrompt(page);
  await page.goto("/formatacao-de-computador-curitiba#agendamento");
  await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId("smart-location-dialog")).toHaveCount(0);

  const ctx = await page.evaluate(() =>
    JSON.parse(window.sessionStorage.getItem("pdt_triage_deeplink_v1") ?? "null"),
  );
  expect(ctx?.context?.equipment).toBe("pc_notebook");
  expect(ctx?.context?.symptom).toBeTruthy();
  // Nunca inventa localidade
  expect(ctx?.context?.city).toBeUndefined();

  const draft = await page.evaluate(() =>
    JSON.parse(window.sessionStorage.getItem("pdt_triage_draft_v1") ?? "null"),
  );
  expect(draft?.state?.equipment).toBe("pc_notebook");
});

test("querystring define cidade/bairro e o contexto sobrevive ao reload", async ({ page }) => {
  await suppressLocationPrompt(page);
  await page.goto("/?cidade=Curitiba&bairro=Merc%C3%AAs&servico=virus#triagem");
  await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId("smart-location-dialog")).toHaveCount(0);

  const ctx = await page.evaluate(() =>
    JSON.parse(window.sessionStorage.getItem("pdt_triage_deeplink_v1") ?? "null"),
  );
  expect(ctx?.context?.city).toBe("Curitiba");
  expect(ctx?.context?.neighborhood).toBe("Mercês");
  expect(ctx?.context?.equipment).toBe("pc_notebook");

  await page.reload();
  const after = await page.evaluate(() =>
    JSON.parse(window.sessionStorage.getItem("pdt_triage_deeplink_v1") ?? "null"),
  );
  expect(after?.context?.city).toBe("Curitiba");
  expect(after?.context?.neighborhood).toBe("Mercês");
});

test("abertura por deep-link registra analytics com superfície própria", async ({ page }) => {
  await suppressLocationPrompt(page);
  await page.goto("/precos#agendamento");
  await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId("smart-location-dialog")).toHaveCount(0);

  const events = await page.evaluate(
    () =>
      (window as unknown as { __PDT_ANALYTICS_QUEUE__?: Record<string, unknown>[] })
        .__PDT_ANALYTICS_QUEUE__ ?? [],
  );
  const open = events.find((e) => e.event === "triage_open" && e.surface === "deeplink_hash");
  expect(open, "triage_open com surface deeplink_hash não registrado").toBeTruthy();
  expect(open!.page_path).toBe("/precos");
});


const HOME_SYMPTOM_CASES = [
  { label: "Computador lento ou travando", to: "/upgrade-ssd-curitiba", equipment: "pc_notebook", symptom: "virus_slow" },
  { label: "Notebook não liga ou desliga sozinho", to: "/conserto-de-notebook-curitiba", equipment: "pc_notebook" },
  { label: "Vírus ou programas indesejados", to: "/remocao-de-virus-curitiba", equipment: "pc_notebook", symptom: "virus_slow" },
  { label: "Sistema instável após atualização", to: "/formatacao-de-computador-curitiba", equipment: "pc_notebook", symptom: "windows_system" },
  { label: "Internet ou Wi-Fi instável", to: "/servicos/configuracao-wifi-curitiba", equipment: "pc_notebook", symptom: "install_config" },
  { label: "Trava com muitos programas abertos", to: "/upgrade-memoria-ram-curitiba", equipment: "pc_notebook" },
] as const;

for (const item of HOME_SYMPTOM_CASES) {
  test(`card de sintoma "${item.label}" abre a triagem com contexto validado`, async ({ page }) => {
    await suppressLocationPrompt(page);
    await page.goto(
      item.symptom
        ? "/"
        : "/?servico=formatacao-de-computador&service=formatacao-de-computador",
    );
    await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", {
      timeout: 15_000,
    });
    const trigger = page.locator("[data-cinema-symptom-card]").filter({ hasText: item.label });
    await expect(trigger).toHaveAttribute("href", item.to);
    await trigger.click();

    await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toBeVisible({ timeout: 15_000 });
    await expect(page.getByTestId("smart-location-dialog")).toHaveCount(0);
    const readContext = () =>
      page.evaluate(() => {
        const raw = sessionStorage.getItem("pdt_triage_deeplink_v1");
        return raw ? JSON.parse(raw).context : null;
      });
    await expect.poll(readContext).toMatchObject({
      equipment: item.equipment,
      ...(item.symptom ? { symptom: item.symptom } : {}),
    });
    const context = await readContext();
    expect(context.city).toBeUndefined();
    expect(context.neighborhood).toBeUndefined();
    if (!item.symptom) expect(context.symptom).toBeUndefined();
    await expect.poll(() => new URL(page.url()).hash).toBe("");
  });
}

test.describe("fallback dos cards de sintomas sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("mantém a rota canônica navegável sem hidratação", async ({ page }) => {
    await page.goto("/");
    const trigger = page.locator("[data-cinema-symptom-card]").first();
    await expect(trigger).toHaveAttribute("href", "/upgrade-ssd-curitiba");
    await trigger.click();
    await expect(page).toHaveURL(/\/upgrade-ssd-curitiba$/);
  });
});

test("fallback para a rota canônica quando o listener da triagem ainda não está pronto", async ({ page }) => {
  await suppressLocationPrompt(page);
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
  await page.locator("body").evaluate((body) => body.removeAttribute("data-triage-ready"));

  const trigger = page.locator("[data-cinema-symptom-card]").first();
  await trigger.click();

  await expect(page).toHaveURL(/\/upgrade-ssd-curitiba$/);
  await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toHaveCount(0);
});
