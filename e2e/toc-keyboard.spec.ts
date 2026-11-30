import { test, expect, type Page } from "@playwright/test";

/**
 * Rodada 3R / E360-R1.10 — navegação por teclado no sumário navegável.
 * O alvo precisa ser focável no próprio SSR, não só após o onClick.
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
  { name: "mobile", size: { width: 390, height: 844 } },
  { name: "tablet", size: { width: 768, height: 1024 } },
  { name: "desktop", size: { width: 1440, height: 900 } },
];

async function checkToc(page: Page) {
  const toc = page.locator("[data-page-toc]").first();
  await expect(toc).toBeVisible({ timeout: 15_000 });

  // Todos os links, inclusive os duplicados responsivos, precisam apontar
  // para um alvo único e focável antes de qualquer ativação.
  await expect.poll(() => toc.locator('a[href^="#"]').evaluateAll((links) =>
    links.flatMap((link) => {
      const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
      const targets = Array.from(document.querySelectorAll("[id]")).filter((el) => el.id === id);
      const target = targets[0];
      return targets.length !== 1 || target.getAttribute("tabindex") !== "-1" ||
        !(parseFloat(getComputedStyle(target).scrollMarginTop) >= 64) ? [id] : [];
    }),
  ), { message: "âncoras únicas, foco e margem presentes antes do clique" }).toEqual([]);

  const summary = toc.locator("summary:visible").first();
  if (await summary.count()) {
    await summary.focus();
    await expect(summary).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(toc.locator("details")).toHaveAttribute("open", "");
  }

  const link = toc.locator("a:visible").first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href).toMatch(/^#/);
  const id = decodeURIComponent(href!.slice(1));
  const target = page.locator(`[id="${id}"]`);

  await link.focus();
  await expect(link).toBeFocused();
  expect(await link.getAttribute("class")).toContain("focus-visible:ring-2");

  await page.keyboard.press("Enter");
  await expect(target).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.location.hash)).toBe(href);
  // O scroll pode ser suave; aguarda a posição real sem sleep fixo.
  await expect.poll(() => target.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return rect.top >= 64 && rect.top < window.innerHeight;
  })).toBe(true);
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => !!document.activeElement?.closest("[data-page-toc]"))).toBe(false);
}

for (const vp of VIEWPORTS) {
  for (const path of PAGES) {
    test(`${vp.name} ${path}: sumário navegável por teclado`, async ({ page }) => {
      await page.setViewportSize(vp.size);
      // Sem disputa de foco com diálogo de localização não relacionado;
      // sua jornada é coberta pela suíte de geolocalização.
      await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
      await checkToc(page);
    });
  }
}

test.describe("sumário SSR sem JavaScript", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });
  for (const [index, path] of [
    "/guias/organizacao-de-ti-para-pequenos-escritorios",
    "/seguranca-dos-dados",
    "/conserto-de-notebook-curitiba",
  ].entries()) {
    test(`âncora nativa ${VIEWPORTS[index].name}: ${path}`, async ({ page }) => {
      await page.setViewportSize(VIEWPORTS[index].size);
      // CSS carregado por link SSR pode chegar depois de DOMContentLoaded.
      await page.goto(path, { waitUntil: "load" });
      await checkToc(page);
    });
  }
});
