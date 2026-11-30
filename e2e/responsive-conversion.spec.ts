import { test, expect, type Locator } from "@playwright/test";
import { mockTriageOpening } from "./utils/triage";

/**
 * Regressão de conversão/responsividade: CTA de WhatsApp na primeira dobra,
 * banner de cookies sem sobreposição e âncoras do sumário navegáveis.
 */
const WIDTHS = [360, 390, 430, 768, 1366, 1440];

// Geometry in both axes; a shared vertical band is fine when the controls
// are side by side. Missing or obscured controls must fail, not skip.
async function separateControls(a: Locator, b: Locator) {
  await expect(a).toBeVisible();
  await expect(b).toBeVisible();
  await expect.poll(async () => {
    const [x, y] = await Promise.all([a.boundingBox(), b.boundingBox()]);
    return !!x && !!y && (x.x + x.width <= y.x || y.x + y.width <= x.x ||
      x.y + x.height <= y.y || y.y + y.height <= x.y);
  }).toBe(true);
}

for (const width of WIDTHS) {
  test.describe(`viewport ${width}px`, () => {
    test.use({ viewport: { width, height: width < 1000 ? 780 : 900 } });

    test("CTA principal da home fica na primeira dobra", async ({ page }) => {
      await mockTriageOpening(page);
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 20_000 });
      const cta = page.locator('[data-cta-label="hero_whatsapp"]').first();
      await expect(cta).toBeVisible();
      const box = await cta.boundingBox();
      const vh = page.viewportSize()!.height;
      expect(box).not.toBeNull();
      expect(box!.y + box!.height).toBeLessThanOrEqual(vh);
    });

    test("banner de cookies não cobre o CTA principal", async ({ page }) => {
      await mockTriageOpening(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 20_000 });
      const banner = page.locator("[data-cookie-banner-root]");
      const cta = page.locator('[data-cta-label="hero_whatsapp"]');
      const float = page.locator(".whatsapp-float");
      const controlsAreClear = async () => {
        await separateControls(banner, cta);
        await separateControls(banner, float);
        await separateControls(cta, float);
        await expect.poll(async () => {
          const box = await cta.boundingBox();
          return !!box && box.y >= 0 && box.y + box.height <= page.viewportSize()!.height;
        }).toBe(true);
        // Actionability checks verify real pointer hit targets, not just rects.
        await cta.click({ trial: true });
        await float.click({ trial: true });
      };
      await controlsAreClear();
      await banner.getByRole("button", { name: "Preferências" }).click();
      await controlsAreClear();

      // Consent must not be a prerequisite for starting the funnel.
      const originalURL = page.url();
      await cta.click();
      const dialog = page.getByRole("dialog", { name: "Triagem técnica" });
      await expect(dialog).toBeVisible();
      await expect(page).toHaveURL(originalURL);
      await expect(float).toBeHidden();
      expect(await page.evaluate(() => localStorage.getItem("pdt_cookie_consent_v1"))).toBeNull();
      await expect(page.locator('script[src*="googletagmanager.com"], script[src*="pagead2.googlesyndication.com"]')).toHaveCount(0);

      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(banner.getByRole("button", { name: "Salvar preferências" })).toBeVisible();
      await banner.getByRole("button", { name: "Recusar" }).click();
      await expect(banner).toHaveCount(0);
      await expect(float).toBeVisible();
      await float.click({ trial: true });
    });

    test("sumário de preços leva às âncoras", async ({ page }) => {
      await page.goto("/precos");
      const toc = page.locator("[data-page-toc] a").first();
      if ((await toc.count()) === 0) return;
      const href = await toc.getAttribute("href");
      expect(href).toBeTruthy();
      const id = href!.replace("#", "");
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    });
  });
}
