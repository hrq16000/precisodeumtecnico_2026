import { expect, test } from "@playwright/test";

const cases = [
  { path: "/status-os", canonicalPath: "/status-os", title: /Status da Ordem de Serviço/, heading: "Status da Ordem de Serviço" },
  { path: "/status-da-ordem-de-servico", canonicalPath: "/status-os", title: /Status da Ordem de Serviço/, heading: "Status da Ordem de Serviço" },
  { path: "/assistente-de-sintomas", canonicalPath: "/assistente-de-sintomas", title: /Assistente de sintomas/, heading: "Assistente de sintomas" },
];

for (const { path, canonicalPath, title, heading } of cases) {
  test(`${path} — metadados únicos sem depender da hidratação`, async ({ page, request }) => {
    const canonical = `https://precisodeumtecnico.com${canonicalPath}`;
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const head = html.match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
    expect(head.match(/<title[^>]*>(.*?)<\/title>/i)?.[1]).toMatch(title);
    expect(head).toMatch(/<link(?=[^>]*rel="canonical")[^>]*>/i);
    expect(head.match(/<link(?=[^>]*rel="canonical")[^>]*>/i)?.[0]).toContain(`href="${canonical}"`);
    expect(head).toMatch(/<meta(?=[^>]*property="og:image")(?=[^>]*content="https:\/\/precisodeumtecnico\.com\/og\/default\.jpg")[^>]*>/i);

    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page).toHaveTitle(title);
    await expect(page.locator('head link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('head meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('head meta[name="twitter:image"]')).toHaveCount(1);
  });
}
