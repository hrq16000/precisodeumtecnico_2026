import { test, expect, devices } from "@playwright/test";

/**
 * Rodada 3R — navegação por teclado no sumário navegável.
 *
 * Cobre as páginas empresariais e de serviço que receberam o padrão visual:
 *  - links do sumário são alcançáveis por Tab e têm foco visível;
 *  - Enter navega para a seção e move o foco para o alvo;
 *  - o alvo não fica sob o header fixo (scroll-margin-top aplicado).
 */

const PAGES = [
  "/guias/organizacao-de-ti-para-pequenos-escritorios",
  "/guias/como-escolher-uma-workstation",
  "/empresa-de-ti-curitiba",
  "/seguranca-dos-dados",
  "/servicos/suporte-tecnico-empresarial",
  "/conserto-de-notebook-curitiba",
];

const VIEWPORTS = [
  { name: "mobile", size: devices["Pixel 5"].viewport },
  { name: "desktop", size: { width: 1280, height: 900 } },
];

for (const vp of VIEWPORTS) {
  for (const path of PAGES) {
    test(`${vp.name} ${path}: sumário navegável por teclado`, async ({ page }) => {
      await page.setViewportSize(vp.size);
      await page.goto(path, { waitUntil: "domcontentloaded" });

      const toc = page.locator("[data-page-toc]").first();
      await toc.waitFor({ state: "attached", timeout: 15_000 });

      // No mobile o sumário é um <details>; abre pelo summary via teclado.
      const summary = toc.locator("summary:visible").first();
      if (await summary.count()) {
        await summary.focus();
        const focusedSummary = await page.evaluate(
          () => document.activeElement?.tagName.toLowerCase() ?? "",
        );
        expect(focusedSummary).toBe("summary");
        await page.keyboard.press("Enter");
      }

      const link = toc.locator("a:visible").first();
      await link.waitFor({ state: "visible" });
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^#/);
      const id = (href ?? "").slice(1);

      await link.focus();
      // Foco visível: o link focado deve expor um outline/ring (classe focus-visible).
      const cls = await link.getAttribute("class");
      expect(cls).toContain("focus-visible:ring-2");

      await page.keyboard.press("Enter");
      await page.waitForTimeout(700);

      // O foco vai para a seção-alvo
      const activeId = await page.evaluate(() => document.activeElement?.id ?? "");
      expect(activeId).toBe(id);

      // scroll-margin-top aplicado (não fica sob o header fixo)
      const margin = await page.evaluate((anchorId) => {
        const el = document.getElementById(anchorId);
        return el ? parseFloat(getComputedStyle(el).scrollMarginTop || "0") : -1;
      }, id);
      expect(margin, "alvo precisa de scroll-margin-top").toBeGreaterThanOrEqual(64);

      // Alvo visível abaixo do header
      const top = await page.evaluate(
        (anchorId) => document.getElementById(anchorId)?.getBoundingClientRect().top ?? -1,
        id,
      );
      expect(top).toBeGreaterThanOrEqual(0);
    });
  }
}

/** Native fragment navigation must work while the JS bundle is still loading. */
test.describe("Sumário — fallback sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  const fallbackPages = [
    "/guias/organizacao-de-ti-para-pequenos-escritorios",
    "/conserto-de-notebook-curitiba",
  ];
  for (const vp of VIEWPORTS) {
    for (const path of fallbackPages) {
      test(`${vp.name} ${path}: Enter focaliza âncora no HTML inicial`, async ({ page }) => {
        await page.setViewportSize(vp.size);
        await page.emulateMedia({ reducedMotion: "reduce" });
        const response = await page.goto(path, { waitUntil: "domcontentloaded" });
        expect(response?.status()).toBe(200);
        const toc = page.locator("[data-page-toc]").first();
        const summary = toc.locator("summary:visible").first();
        if (await summary.count()) {
          await summary.focus();
          await page.keyboard.press("Enter");
        }
        const link = toc.locator("a:visible").first();
        await expect(link).toBeVisible();
        const href = await link.getAttribute("href");
        expect(href).toMatch(/^#/);
        const id = href!.slice(1);
        const target = page.locator(`[id="${id}"]`);
        await expect(target).toHaveAttribute("tabindex", "-1");
        expect(await target.getAttribute("data-toc-anchor")).not.toBeNull();
        await link.focus();
        await page.keyboard.press("Enter");
        await expect(target).toBeFocused();
        expect(new URL(page.url()).hash).toBe(href);
        const margin = await target.evaluate((el) => parseFloat(getComputedStyle(el).scrollMarginTop));
        expect(margin).toBeGreaterThanOrEqual(64);
      });
    }
  }
});
