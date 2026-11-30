import { test, expect, type Page } from "@playwright/test";

const KEYWORDS = [
  "/formatacao-de-computador-curitiba", "/remocao-de-virus-curitiba", "/upgrade-ssd-curitiba",
  "/upgrade-memoria-ram-curitiba", "/conserto-de-notebook-curitiba", "/suporte-tecnico-remoto",
  "/assistencia-tecnica-empresas-curitiba",
];
const ENTERPRISE = [
  "/empresa-de-ti-curitiba", "/servicos/suporte-tecnico-empresarial", "/servicos/manutencao-preventiva-empresas",
  "/servicos/backup-para-empresas", "/servicos/redes-e-wifi",
];
const GUIDES = ["/guias/organizacao-de-ti-para-pequenos-escritorios", "/guias/como-escolher-uma-workstation"];
const SECURITY = "/seguranca-dos-dados";
const paths = [...KEYWORDS, ...ENTERPRISE, ...GUIDES, SECURITY];

function schemas(html: string) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  return [...head.matchAll(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)].flatMap((match) => {
    const value = JSON.parse(match[1]);
    return Array.isArray(value) ? value : [value];
  });
}

test("catálogo: 15 rotas com metadados e schemas específicos no HTML SSR", async ({ page }) => {
  test.setTimeout(60_000);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of paths) {
    const response = await page.request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
    const title = head.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
    const description = head.match(/<meta\b(?=[^>]*\bname="description")[^>]*\bcontent="([^"]+)"/i)?.[1];
    expect(title, path).toBeTruthy();
    expect(description, path).toBeTruthy();
    expect(titles.has(title!), path).toBe(false);
    expect(descriptions.has(description!), path).toBe(false);
    titles.add(title!);
    descriptions.add(description!);
    expect([...head.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/gi)]).toHaveLength(1);
    const canonical = `https://precisodeumtecnico.com${path}`;
    expect(head.match(/<link\b[^>]*\brel="canonical"[^>]*>/i)?.[0]).toContain(`href="${canonical}"`);
    const blocks = schemas(html);
    for (const type of ["WebPage", "BreadcrumbList", "FAQPage"]) {
      expect(blocks.filter((b) => b["@type"] === type), `${path}: ${type}`).toHaveLength(1);
    }
    expect(blocks.filter((b) => b["@type"] === "Service")).toHaveLength(KEYWORDS.includes(path) || ENTERPRISE.includes(path) ? 1 : 0);
    expect(blocks.filter((b) => b["@type"] === "Article")).toHaveLength(GUIDES.includes(path) ? 1 : 0);
    expect(blocks.find((b) => b["@type"] === "WebPage").url).toBe(canonical);
    expect(blocks.find((b) => b["@type"] === "BreadcrumbList").itemListElement.at(-1).item).toBe(canonical);
    expect(blocks.find((b) => b["@type"] === "FAQPage").mainEntity.length).toBeGreaterThan(0);
  }
});

async function checkDom(page: Page, expectedPath: string, hasService: boolean) {
  const canonical = `https://precisodeumtecnico.com${expectedPath}`;
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
  const onlyRoute = <T extends Record<string, unknown>>(blocks: T[]) => blocks.filter((b) => ["WebPage", "BreadcrumbList", "FAQPage", "Service", "Article"].includes(String(b["@type"]))).sort((a, b) => String(a["@type"]).localeCompare(String(b["@type"])));
  const ssr = onlyRoute(schemas(await (await page.request.get(expectedPath)).text()));
  await expect.poll(async () => {
    const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((s) => {
      const value = JSON.parse(s);
      return Array.isArray(value) ? value : [value];
    });
    return onlyRoute(blocks);
  }).toEqual(ssr);
  expect(ssr.filter((b) => b["@type"] === "Service")).toHaveLength(hasService ? 1 : 0);
  const faq = ssr.find((b) => b["@type"] === "FAQPage");
  await expect(page.locator("[data-faq-question]")).toHaveText(faq.mainEntity.map((q: { name: string }) => q.name));
}

test("empresas e segurança: SSR, FAQ visível e schemas únicos após hidratação e troca", async ({ page }) => {
  test.setTimeout(60_000);
  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  const start = "/servicos/backup-para-empresas";
  await page.goto(start);
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
  await checkDom(page, start, true);
  const dest = "/seguranca-dos-dados";
  const link = page.locator(`a[href="${dest}"]:visible`).first();
  await expect(link).toBeVisible();
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${dest}$`));
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);
  await checkDom(page, dest, false);
  await page.goBack();
  await checkDom(page, start, true);
});
