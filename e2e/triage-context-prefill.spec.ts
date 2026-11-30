import { expect, test } from "@playwright/test";
import { mockTriageOpening } from "./utils/triage";

const path = "/servicos/troca-de-tela-tv-curitiba";
const source = "servicos_troca_tela_tv_curitiba";

for (const width of [390, 768, 1440]) {
  test(`CTA contextual preserva equipamento/sintoma/cidade e a rota (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await mockTriageOpening(page);
    await page.goto(path);
    await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
    const originalUrl = page.url();
    const trigger = page.locator(`button[data-triage-source="${source}"]`).first();
    await trigger.evaluate(el => el.scrollIntoView({ block: "center" }));
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Triagem técnica" });
    await expect(dialog).toHaveCount(1);
    await expect(dialog.getByRole("heading", { name: /Identificação — TV/ })).toBeVisible();
    const readDraft = () => page.evaluate(() => JSON.parse(sessionStorage.getItem("pdt_triage_draft_v1") ?? "null")?.state);
    await expect.poll(readDraft).toMatchObject({
      currentStep: "deviceDetails", equipment: "tv", symptom: "screen_broken",
      contact: { city: "Curitiba" }, termsAccepted: {},
    });
    expect(page.url()).toBe(originalUrl);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    expect(page.url()).toBe(originalUrl);
    await trigger.evaluate(el => el.scrollIntoView({ block: "center" }));
    await trigger.click();
    await expect(dialog.getByRole("heading", { name: /Identificação — TV/ })).toBeVisible();
    await expect.poll(readDraft).toMatchObject({ equipment: "tv", symptom: "screen_broken", contact: { city: "Curitiba" } });
  });
}
