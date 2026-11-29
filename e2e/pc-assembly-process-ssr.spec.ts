import { expect, test } from "@playwright/test";

const path = "/servicos/pc-gamer/como-funciona";
const canonical = "https://precisodeumtecnico.com" + path;
type Schema = {
  "@type": string;
  mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
  step?: { url: string }[];
};
function parseSchemas(scripts: string[]): Schema[] {
  return scripts.flatMap((script) => {
    const item = JSON.parse(script);
    return Array.isArray(item) ? item : [item];
  });
}

test("PC gamer: FAQ e HowTo únicos no SSR e na página hidratada", async ({ page, request }) => {
  const response = await request.get(path);
  expect(response.status()).toBe(200);
  const head = (await response.text()).match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
  const schemas = parseSchemas([...head.matchAll(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]));
  const faqs = schemas.filter((schema) => schema["@type"] === "FAQPage");
  const howTo = schemas.filter((schema) => schema["@type"] === "HowTo");
  expect(faqs).toHaveLength(1);
  expect(faqs[0].mainEntity).toHaveLength(5);
  expect(howTo).toHaveLength(1);
  expect(howTo[0].step).toHaveLength(7);
  expect(head.match(/<link(?=[^>]*rel="canonical")[^>]*>/gi)).toHaveLength(1);
  expect(head).toContain('href="' + canonical + '"');

  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  await page.goto(path);
  await expect(page.getByRole("heading", { level: 1, name: "Como funciona a montagem de PC gamer" })).toBeVisible();
  await expect(page.locator('head link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", canonical);
  await expect(page.getByTestId("faq-question")).toHaveText(faqs[0].mainEntity!.map((q) => q.name));
  await expect(page.locator("[data-faq-answer]")).toHaveText(faqs[0].mainEntity!.map((q) => q.acceptedAnswer.text));
  await expect.poll(async () => parseSchemas(await page.locator('script[type="application/ld+json"]').allTextContents()).filter((s) => s["@type"] === "FAQPage" || s["@type"] === "HowTo")).toEqual(schemas.filter((s) => s["@type"] === "FAQPage" || s["@type"] === "HowTo"));
});
