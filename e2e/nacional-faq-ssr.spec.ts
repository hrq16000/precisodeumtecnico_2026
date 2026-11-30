import { expect, test, type Page } from "@playwright/test";

type FaqPage = {
  "@type": "FAQPage";
  mainEntity: { name: string; acceptedAnswer: { text: string } }[];
};

const city = "/atendimento-nacional/recife";
const bairro = "/atendimento-nacional/recife/casa-forte";
const service = "/servico-em-nacional/rio-de-janeiro/ipanema/recuperacao-dados";

function faqPages(scripts: string[]): FaqPage[] {
  return scripts.flatMap((script) => {
    const parsed = JSON.parse(script);
    return Array.isArray(parsed) ? parsed : [parsed];
  }).filter((schema) => schema?.["@type"] === "FAQPage");
}

async function rawFaq(page: Page, path: string) {
  const response = await page.request.get(path);
  expect(response.status()).toBe(200);
  const html = await response.text();
  // JSON-LD pode estar no body, junto ao bloco de conteúdo que representa.
  const scripts = [...html.matchAll(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const schemas = faqPages(scripts);
  expect(schemas).toHaveLength(1);
  expect(schemas[0].mainEntity.length).toBeGreaterThan(0);
  return schemas[0];
}

async function assertDom(page: Page, schema: FaqPage) {
  const items = page.getByTestId("regional-faq-items");
  await expect(items.locator("[data-faq-question]")).toHaveText(schema.mainEntity.map((q) => q.name));
  await expect(items.locator("[data-faq-answer]")).toHaveText(schema.mainEntity.map((q) => q.acceptedAnswer.text));
  await expect.poll(async () =>
    faqPages(await page.locator('script[type="application/ld+json"]').allTextContents()),
  ).toEqual([schema]);
}

test("FAQ nacional: SSR e DOM únicos em cidade, bairro e matriz de serviço", async ({ page }) => {
  test.setTimeout(60_000);
  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  const cityFaq = await rawFaq(page, city);
  const bairroFaq = await rawFaq(page, bairro);
  const serviceFaq = await rawFaq(page, service);
  expect(cityFaq.mainEntity).not.toEqual(bairroFaq.mainEntity);
  expect(serviceFaq.mainEntity).not.toEqual(bairroFaq.mainEntity);

  await page.goto(bairro);
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
  await assertDom(page, bairroFaq);
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  await page.locator(`a[href="${city}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`${city}$`));
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);
  await assertDom(page, cityFaq);
  await page.goBack();
  await assertDom(page, bairroFaq);

  await page.goto(service);
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
  await assertDom(page, serviceFaq);
});
