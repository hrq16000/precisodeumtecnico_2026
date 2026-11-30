import { expect, test, type Page } from "@playwright/test";

type ServiceSchema = {
  "@type": "Service";
  serviceType: string;
  name: string;
  url: string;
  areaServed: { name: string };
  provider: { areaServed: { name: string } };
  offers: { price: string; priceSpecification: { minPrice: number; maxPrice: number } };
};
type BreadcrumbSchema = { "@type": "BreadcrumbList"; itemListElement: { position: number; item: string }[] };
type FaqSchema = { "@type": "FAQPage"; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };

function routeSchemas(scripts: string[]) {
  const schemas = scripts.flatMap((script) => {
    const parsed = JSON.parse(script);
    return Array.isArray(parsed) ? parsed : [parsed];
  });
  const service = schemas.filter((schema) => schema?.["@type"] === "Service") as ServiceSchema[];
  const breadcrumb = schemas.filter((schema) => schema?.["@type"] === "BreadcrumbList") as BreadcrumbSchema[];
  const faq = schemas.filter((schema) => schema?.["@type"] === "FAQPage") as FaqSchema[];
  return { service, breadcrumb, faq };
}

async function readRaw(page: Page, path: string, area: string, depth: number) {
  const response = await page.request.get(path);
  expect(response.status()).toBe(200);
  const html = await response.text();
  const scripts = [...html.matchAll(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const schemas = routeSchemas(scripts);
  expect(schemas.service).toHaveLength(1);
  expect(schemas.breadcrumb).toHaveLength(1);
  expect(schemas.faq).toHaveLength(1);
  const service = schemas.service[0];
  const canonical = `https://precisodeumtecnico.com${path}`;
  expect(service.serviceType).toBeTruthy();
  expect(service.areaServed.name).toBe(area);
  expect(service.provider.areaServed.name).toBe(area);
  expect(service.url).toBe(canonical);
  expect(Number(service.offers.price)).toBe(service.offers.priceSpecification.minPrice);
  expect(service.offers.priceSpecification.maxPrice).toBeGreaterThanOrEqual(service.offers.priceSpecification.minPrice);
  expect(schemas.breadcrumb[0].itemListElement.map((item) => item.position)).toEqual(Array.from({ length: depth }, (_, i) => i + 1));
  expect(schemas.breadcrumb[0].itemListElement.at(-1)?.item).toBe(canonical);
  expect(schemas.faq[0].mainEntity.length).toBeGreaterThanOrEqual(3);
  return schemas;
}

async function assertDom(page: Page, schemas: Awaited<ReturnType<typeof readRaw>>) {
  await expect(page.getByTestId("faq-question")).toHaveText(schemas.faq[0].mainEntity.map((q) => q.name));
  await expect.poll(async () => routeSchemas(await page.locator('script[type="application/ld+json"]').allTextContents())).toEqual(schemas);
}

test("bairros: Service, BreadcrumbList e FAQPage únicos no SSR, hidratação e navegação SPA", async ({ page }) => {
  test.setTimeout(60_000);
  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  const curitiba = "/servicos/reparo-smart-tv/curitiba/batel";
  const sjp = "/servicos/configuracao-wifi/sao-jose-dos-pinhais/afonso-pena";
  const pinhais = "/servicos/troca-de-tela-tv/pinhais/centro";
  const sjpSchemas = await readRaw(page, sjp, "Afonso Pena, São José dos Pinhais, PR", 4);
  const pinhaisSchemas = await readRaw(page, pinhais, "Centro, Pinhais, PR", 4);
  const curitibaSchemas = await readRaw(page, curitiba, "Batel, Curitiba, PR", 3);

  for (const [path, schemas] of [[sjp, sjpSchemas], [pinhais, pinhaisSchemas], [curitiba, curitibaSchemas]] as const) {
    await page.goto(path);
    await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
    await assertDom(page, schemas);
  }

  // Respostas expandíveis têm de coincidir com o JSON-LD da rota.
  for (const faq of curitibaSchemas.faq[0].mainEntity) {
    const question = page.getByTestId("faq-question").filter({ hasText: faq.name });
    await question.click();
    await expect(question.locator("xpath=ancestor::*[@data-faq-item]").locator("[data-faq-answer]")).toHaveText(faq.acceptedAnswer.text);
  }

  const neighbor = page.getByTestId("vizinhos-list").getByRole("link").first();
  const nextPath = (await neighbor.getAttribute("href"))!;
  const nextArea = `${(await neighbor.textContent())?.trim()}, Curitiba, PR`;
  const nextSchemas = await readRaw(page, nextPath, nextArea, 3);
  expect(nextSchemas.service[0].url).not.toBe(curitibaSchemas.service[0].url);
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  await neighbor.click();
  await expect(page).toHaveURL(new RegExp(`${nextPath}$`));
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);
  await assertDom(page, nextSchemas);
  await page.goBack();
  await assertDom(page, curitibaSchemas);
});
