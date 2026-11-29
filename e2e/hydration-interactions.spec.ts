import { test, expect } from "@playwright/test";
import { mockTriageOpening } from "./utils/triage";

test("busca SSR: input protegido e pronto após hidratação; rota real e estado vazio", async ({ page }) => {
  await mockTriageOpening(page);
  const response = await page.request.get("/busca");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body.match(/<input\b(?=[^>]*\bdata-testid="busca-input")[^>]*>/)?.[0]).toMatch(/\bdisabled(?:=""|\s|>)/);
  const errors: string[] = [];
  page.on("console", msg => {
    if (msg.type() === "error" && /hydrat/i.test(msg.text())) errors.push(msg.text());
  });
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/busca?triage=0#busca-sugestoes");
  const field = page.getByTestId("busca-input");
  await expect(field).toBeEnabled();
  await expect(page.getByRole("link", { name: "Chamar no WhatsApp (botão flutuante)" })).toBeVisible();
  await field.fill("wifi batel");
  await expect(page.locator("[data-testid=busca-results] a").first()).toHaveAttribute("href", "/servicos/configuracao-wifi/curitiba/batel");
  await expect(page).toHaveURL(/q=wifi(?:%20|\+)batel/);
  expect(new URL(page.url()).searchParams.get("triage")).toBe("0");
  expect(new URL(page.url()).hash).toBe("#busca-sugestoes");
  await field.fill("zzzzqqq");
  await expect(page.getByTestId("busca-empty")).toBeVisible();
  expect(errors).toEqual([]);
});

for (const width of [390, 768, 1440]) {
  test(`dock não encobre o fim do documento (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await mockTriageOpening(page);
    await page.goto("/");
    await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 20_000 });
    const dock = page.locator("[data-support-dock]");
    const assertDockHeight = () => expect.poll(() => dock.evaluate(node => {
      const measured = Math.ceil(node.getBoundingClientRect().height);
      const reserved = parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom);
      return { measured, reserved, matches: measured === reserved };
    })).toMatchObject({ matches: true });
    await assertDockHeight();
    await expect(page.locator("[data-cookie-consent]")).toBeVisible();
    await page.locator("[data-cookie-consent]").getByRole("button", { name: /preferências/i }).click();
    await assertDockHeight();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(async () => dock.evaluate(node => {
      const footer = document.querySelector("footer");
      if (!footer) return false;
      return footer.getBoundingClientRect().bottom <= node.getBoundingClientRect().top + 2;
    })).toBe(true);
  });
}
