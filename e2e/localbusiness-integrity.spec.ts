import { test, expect } from "@playwright/test";
import { getJsonLdBlocks, findByType } from "./utils/jsonld";

/**
 * Rodada 28.1 — Integridade do JSON-LD LocalBusiness.
 * Home, atendimento nacional (cidade/bairro), gestor e landing por keyword
 * precisam expor NAP, área atendida e horários consistentes.
 */
const ROUTES = [
  "/",
  "/atendimento-nacional/sao-paulo",
  "/gestor-responsavel",
  "/formatacao-de-computador-curitiba",
];

for (const route of ROUTES) {
  test(`LocalBusiness válido em ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForSelector('script[type="application/ld+json"]', { state: "attached" });
    await page.waitForTimeout(400);

    const blocks = await getJsonLdBlocks(page);
    const lb = findByType<Record<string, unknown>>(blocks, "LocalBusiness");
    expect(lb, `LocalBusiness ausente em ${route}`).toBeTruthy();

    // NAP
    expect(lb!.name).toBeTruthy();
    const address = lb!.address as Record<string, string> | undefined;
    expect(address?.addressLocality).toBeTruthy();
    expect(address?.addressRegion).toBe("PR");
    expect(address?.addressCountry).toBe("BR");

    // Área atendida
    expect(lb!.areaServed).toBeTruthy();

    // Horários
    const hours = lb!.openingHoursSpecification as Array<Record<string, unknown>> | undefined;
    expect(Array.isArray(hours) && hours.length > 0).toBe(true);
    expect(hours![0].opens).toBeTruthy();
    expect(hours![0].closes).toBeTruthy();
  });

  test(`BreadcrumbList válido em ${route}`, async ({ page }) => {
    test.skip(route === "/", "Home não usa breadcrumb");
    await page.goto(route);
    await page.waitForSelector('script[type="application/ld+json"]', { state: "attached" });
    await page.waitForTimeout(400);

    const blocks = await getJsonLdBlocks(page);
    const bc = findByType<Record<string, unknown>>(blocks, "BreadcrumbList");
    expect(bc, `BreadcrumbList ausente em ${route}`).toBeTruthy();

    const items = bc!.itemListElement as Array<Record<string, unknown>>;
    expect(items.length).toBeGreaterThanOrEqual(2);
    items.forEach((item, i) => {
      expect(item.position).toBe(i + 1);
      expect(item.name).toBeTruthy();
      expect(String(item.item)).toContain("https://precisodeumtecnico.com");
    });
  });
}

test("landing por keyword não duplica LocalBusiness", async ({ page }) => {
  await page.goto("/formatacao-de-computador-curitiba");
  await page.waitForSelector('script[type="application/ld+json"]', { state: "attached" });
    await page.waitForTimeout(400);
  await page.waitForTimeout(500);
  const blocks = await getJsonLdBlocks(page);
  const count = blocks.filter(
    (b) => (b as { "@type"?: string })["@type"] === "LocalBusiness",
  ).length;
  expect(count).toBe(1);
});


test.describe("head nativo sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  for (const route of ["/atendimento-nacional/sao-paulo", "/gestor-responsavel"]) {
    test(`breadcrumb e canonical presentes no HTML inicial: ${route}`, async ({ page }) => {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      const canonical = `https://precisodeumtecnico.com${route}`;
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
      const blocks = await getJsonLdBlocks(page);
      const breadcrumbs = blocks.filter((block) => (block as { "@type"?: string })["@type"] === "BreadcrumbList");
      expect(breadcrumbs).toHaveLength(1);
      const breadcrumb = breadcrumbs[0] as { itemListElement: { item: string; position: number }[] };
      expect(breadcrumb.itemListElement.at(-1)?.item).toBe(canonical);
      expect(breadcrumb.itemListElement.map((item) => item.position)).toEqual(
        breadcrumb.itemListElement.map((_, i) => i + 1),
      );
      if (route.includes("atendimento-nacional")) {
        const branches = blocks.filter((block) => (block as { "@type"?: string })["@type"] === "LocalBusiness");
        expect(branches).toHaveLength(1);
        expect(branches[0]).toMatchObject({ address: { addressRegion: "PR" } });
        expect(findByType(blocks, "Service")).toMatchObject({ areaServed: { name: "São Paulo" } });
      } else {
        expect(findByType(blocks, "Person")).toBeTruthy();
        expect(findByType(blocks, "FAQPage")).toBeTruthy();
      }
    });
  }
});
