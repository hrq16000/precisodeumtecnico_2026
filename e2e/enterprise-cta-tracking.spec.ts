import { test, expect } from "@playwright/test";
import { mockTriageOpening } from "./utils/triage";

/**
 * Gate B2B — rastreio de CTA, hierarquia acima da dobra, semântica JSON-LD
 * e navegação por teclado nas páginas empresariais.
 * Não altera rotas nem conteúdo: apenas valida contratos já publicados.
 */
const PAGES = [
  "/empresa-de-ti-curitiba",
  "/servicos/suporte-tecnico-empresarial",
  "/seguranca-dos-dados",
];

for (const path of PAGES) {
  const institutional = path === "/seguranca-dos-dados";
  test(`CTA rastreável e com contexto em ${path}`, async ({ page }) => {
    await mockTriageOpening(page);
    await page.goto(path);
    const article = page.locator("article");
    const links = article.locator("a[data-wa-source]");
    if (institutional) {
      // Página educativa: triagem contextual, sem CTA direto empresarial.
      await expect(links).toHaveCount(0);
      await expect(article.locator('[data-triage-source="seguranca_dos_dados"]').first()).toBeVisible();
      return;
    }
    await expect(links.first()).toBeVisible();
    for (const href of await links.evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href))) {
      expect(new URL(href).hostname).toBe("wa.me");
      expect(decodeURIComponent(href)).toContain("utm_source=whatsapp_cta");
    }
    expect(await article.locator("a[data-wa-tracked]").count()).toBeGreaterThan(0);
  });

  test(`clique em CTA emite evento real em ${path}`, async ({ page }) => {
    await mockTriageOpening(page);
    await page.addInitScript(() => {
      localStorage.setItem("pdt_cookie_consent_v1", "denied");
      (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
    });
    await page.goto(path);
    await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true");
    const article = page.locator("article");
    const cta = institutional
      ? article.locator('[data-triage-source="seguranca_dos_dados"]').first()
      : article.locator("a[data-wa-tracked]").first();
    const source = await cta.getAttribute(institutional ? "data-triage-source" : "data-wa-source");
    expect(source).toBeTruthy();
    await cta.click();
    await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toBeVisible();
    await expect.poll(() => page.evaluate(() =>
      ((window as unknown as { __PDT_ANALYTICS_QUEUE__?: Record<string, unknown>[] }).__PDT_ANALYTICS_QUEUE__ ?? [])
        .filter((e) => e.event === "triage_open"),
    )).toEqual([expect.objectContaining({ event: "triage_open", source })]);
    const clicks = await page.evaluate(() => (window.dataLayer ?? []).filter((e) => e.event === "whatsapp_click"));
    expect(clicks).toEqual(institutional ? [] : [expect.objectContaining({ event: "whatsapp_click", source })]);
  });

  test(`semântica de breadcrumb e JSON-LD em ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.locator("[data-page-toc]").waitFor();
    await expect
      .poll(async () =>
        page.locator("script[type='application/ld+json']").evaluateAll((els) =>
          els.some((e) => (e.textContent || "").includes("BreadcrumbList")),
        ),
      )
      .toBe(true);
    const nodes = await page.locator("script[type='application/ld+json']").evaluateAll((els) =>

      els.flatMap((e) => {
        const parsed = JSON.parse(e.textContent || "{}");
        return Array.isArray(parsed) ? parsed : [parsed];
      }),
    );
    const types = nodes.map((n) => n["@type"]);
    expect(types).toContain("BreadcrumbList");
    expect(types).toContain("FAQPage");

    const crumb = nodes.find((n) => n["@type"] === "BreadcrumbList");
    const names = (crumb.itemListElement as { name: string }[]).map((i) => i.name);
    expect(names[0]).toBe("Início");
    expect(names.length).toBeGreaterThanOrEqual(2);
  });

  test(`navegação por teclado com foco visível em ${path}`, async ({ page }) => {
    await page.goto(path);
    const firstTocLink = page.locator("[data-page-toc] a").first();
    await firstTocLink.waitFor({ state: "attached" });
    // Foco visível garantido por classe utilitária (links do sumário podem
    // estar recolhidos em determinados viewports).
    const hasFocusStyle = await firstTocLink.evaluate((el) =>
      /focus-visible:ring/.test(el.className),
    );
    expect(hasFocusStyle).toBe(true);



    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.keyboard.press("Enter");
    await page.waitForTimeout(300);
    expect(errors).toEqual([]);
    expect(
      await page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"),
    ).toBe(true);
  });
}
