import { expect, test } from "@playwright/test";

for (const { path, expectedSchema } of [
  { path: "/servicos", expectedSchema: "OfferCatalog" },
  { path: "/regioes/curitiba", expectedSchema: "FAQPage" },
]) {
  test(`head local — ${path} preserva schema no SSR e hidratação`, async ({ request, page }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const head = html.match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
    const schemas = [...head.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
      .flatMap((match) => { try { return [JSON.parse(match[1])]; } catch { return []; } });
    expect(schemas.filter((schema) => schema["@type"] === expectedSchema)).toHaveLength(1);
    await page.goto(path);
    await expect(page.locator("main h1")).toBeVisible();
    await expect.poll(async () => page.locator('head script[type="application/ld+json"]').evaluateAll(
      (nodes, type) => nodes.map((node) => { try { return JSON.parse(node.textContent ?? ""); } catch { return {}; } })
        .filter((schema) => schema["@type"] === type).length,
      expectedSchema,
    )).toBe(1);
  });
}
