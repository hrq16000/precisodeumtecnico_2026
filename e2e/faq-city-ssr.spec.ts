import { expect, test, type Page } from "@playwright/test";

type Faq = { "@type": "Question"; name: string; acceptedAnswer: { "@type": "Answer"; text: string } };
type FaqPage = { "@type": "FAQPage"; mainEntity: Faq[] };

function faqPages(scripts: string[]): FaqPage[] {
  return scripts.flatMap((script) => {
    const parsed = JSON.parse(script);
    return Array.isArray(parsed) ? parsed : [parsed];
  }).filter((schema) => schema?.["@type"] === "FAQPage");
}

async function readDomFaq(page: Page) {
  return faqPages(await page.locator('script[type="application/ld+json"]').allTextContents());
}

async function rawFaq(page: Page, path: string) {
  const response = await page.request.get(path);
  expect(response.status()).toBe(200);
  const html = await response.text();
  const head = html.match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
  const scripts = [...head.matchAll(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const schemas = faqPages(scripts);
  expect(schemas).toHaveLength(1);
  expect(schemas[0].mainEntity.length).toBeGreaterThan(0);
  return schemas[0];
}

test("CFTV Campo Largo: FAQ único no SSR, hidratação e mudança de serviço", async ({ page }) => {
  test.setTimeout(60_000);
  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  const origin = "/servico-em/campo-largo/cftv";
  const destination = "/servico-em/campo-largo/informatica";
  const cftv = await rawFaq(page, origin);
  const informatica = await rawFaq(page, destination);
  expect(cftv.mainEntity).toHaveLength(7);
  expect(informatica.mainEntity).not.toEqual(cftv.mainEntity);

  await page.goto(origin);
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  await expect(page.getByTestId("faq-question")).toHaveText(cftv.mainEntity.map((q) => q.name));
  await expect.poll(() => readDomFaq(page)).toEqual([cftv]);

  // Conferir também as respostas que o acordeão mantém colapsadas por padrão.
  for (const faq of cftv.mainEntity) {
    const question = page.getByTestId("faq-question").filter({ hasText: faq.name });
    await question.click();
    await expect(question.locator("xpath=ancestor::*[@data-faq-item]").locator("[data-faq-answer]")).toHaveText(faq.acceptedAnswer.text);
  }

  await page.locator(`a[href="${destination}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`${destination}$`));
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);
  await expect(page.getByTestId("faq-question")).toHaveText(informatica.mainEntity.map((q) => q.name));
  await expect.poll(() => readDomFaq(page)).toEqual([informatica]);
  await page.goBack();
  await expect(page.getByTestId("faq-question")).toHaveText(cftv.mainEntity.map((q) => q.name));
  await expect.poll(() => readDomFaq(page)).toEqual([cftv]);
});


// A amostra determinística de localidades pode não visitar estas rotas específicas.
// A regressão exige o FAQ no head inicial, único após hidratação e com
// perguntas/respostas idênticas ao acordeão existente — sem alterar a copy.
for (const path of ["/regioes/colombo", "/servicos/tvs/curitiba", "/servicos/configuracao-wifi/colombo"]) {
  test(`${path}: FAQ no head SSR e paridade com conteúdo após hidratação`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
    const serverFaq = await rawFaq(page, path);

    await page.goto(path, { waitUntil: "networkidle" });
    const questions = page.getByTestId("faq-question");
    await expect(questions).toHaveText(serverFaq.mainEntity.map((q) => q.name));
    await expect.poll(() => readDomFaq(page)).toEqual([serverFaq]);

    for (let i = 0; i < serverFaq.mainEntity.length; i++) {
      const question = questions.nth(i);
      await question.click();
      await expect(question.locator("xpath=ancestor::*[@data-faq-item]").locator("[data-faq-answer]"))
        .toHaveText(serverFaq.mainEntity[i].acceptedAnswer.text);
    }

    // Revalidar após interagir com o DOM; não permitir segunda FAQ via Helmet.
    await expect.poll(() => readDomFaq(page)).toEqual([serverFaq]);
  });
}
