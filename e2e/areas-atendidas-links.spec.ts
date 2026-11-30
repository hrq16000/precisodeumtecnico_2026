import { test, expect, type Page } from "@playwright/test";

/**
 * /areas-atendidas — hub de SEO local.
 * Valida que os links de cidades e bairros abrem sem 404, em mobile e desktop.
 * O 404 é identificado pelo contrato do NotFound (title "Página Não Encontrada").
 */

const VIEWPORTS = [
  { label: "mobile", width: 390, height: 844 },
  { label: "desktop", width: 1280, height: 900 },
] as const;

/** Amostra determinística de links para manter o spec dentro do timeout. */
const SAMPLE = 14;

async function collectTargets(page: Page): Promise<string[]> {
  await page.goto("/areas-atendidas", { waitUntil: "domcontentloaded" });
  await expect(page.locator("main h1")).toBeVisible();
  await expect.poll(() => page.locator('main a[href^="/regioes/"], main a[href^="/atendimento-nacional/"]').count()).toBeGreaterThan(10);
  const hrefs = await page.$$eval("main a[href], section a[href]", (as) =>
    as.map((a) => a.getAttribute("href") ?? ""),
  );
  const targets = hrefs
    .filter((h) => /^\/(regioes|atendimento-nacional)\//.test(h))
    .map((h) => h.split("#")[0].split("?")[0]);
  return Array.from(new Set(targets));
}

for (const vp of VIEWPORTS) {
  test.describe(`areas-atendidas · ${vp.label}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test("lista cidades e bairros com links sem 404", async ({ page }) => {
      // 14 full navigations need their own budget; do not wait for nonessential requests.
      test.setTimeout(120_000);
      const targets = await collectTargets(page);
      expect(targets.length).toBeGreaterThan(10);

      const step = Math.max(1, Math.floor(targets.length / SAMPLE));
      const sample = targets.filter((_, i) => i % step === 0).slice(0, SAMPLE);

      for (const path of sample) {
        const response = await page.goto(path, { waitUntil: "domcontentloaded", timeout: 15_000 });
        expect(response?.status(), `HTTP de ${path}`).toBe(200);
        expect(new URL(page.url()).pathname, `rota entregue: ${path}`).toBe(path);
        const heading = page.locator("main h1");
        await expect(heading, `H1 de ${path}`).toBeVisible();
        await expect(heading, `404 lógico em ${path}`).not.toContainText(/página não encontrada/i);
        await expect(page, `404 no title de ${path}`).not.toHaveTitle(/página não encontrada/i);
      }
    });
  });
}
