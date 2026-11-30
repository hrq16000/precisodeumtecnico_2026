import { expect, test } from "@playwright/test";

const cases = [
  { path: "/conserto-de-notebook-curitiba", title: /Conserto de Notebook em Curitiba/i },
  { path: "/servicos/backup-para-empresas", title: /Backup para Empresas/i },
];

for (const { path, title } of cases) {
  test(`catálogo SEO — ${path} preserva head SSR e hidratado`, async ({ request, page }) => {
    const canonical = `https://precisodeumtecnico.com${path}`;
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const head = html.match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
    expect(head.match(/<title[^>]*>(.*?)<\/title>/i)?.[1]).toMatch(title);
    expect(head.match(/<link(?=[^>]*rel="canonical")[^>]*>/i)?.[0]).toContain(`href="${canonical}"`);
    expect(head).toMatch(/<meta(?=[^>]*property="og:image")(?=[^>]*content="https:\/\/precisodeumtecnico\.com\/og\/)[^>]*>/i);
    const schemas = [...head.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
      .flatMap((match) => { try { return [JSON.parse(match[1])]; } catch { return []; } });
    expect(schemas.filter((schema) => schema["@type"] === "FAQPage")).toHaveLength(1);
    expect(schemas.filter((schema) => schema["@type"] === "BreadcrumbList")).toHaveLength(1);
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('head link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('head meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('main h1')).toBeVisible();
  });
}
