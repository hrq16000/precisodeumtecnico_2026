import { test, expect, type Page } from "@playwright/test";

/**
 * FAQPage JSON-LD nas páginas CidadeNacional e BairroNacional.
 * Verificamos:
 *   - existe pelo menos um bloco JSON-LD com @type=FAQPage
 *   - possui mainEntity com perguntas/respostas não-vazias
 *   - o conteúdo muda de slug para slug (evita FAQ idêntica em N páginas)
 */

function snapshotFaq(source: string | null) {
  const doc = source === null
    ? document
    : new DOMParser().parseFromString(source, "text/html");
  const region = doc.querySelector('[data-testid="regional-faq-items"]');
  const visible = Array.from(region?.querySelectorAll("[data-faq-item]") ?? []).map((item) => ({
    q: item.querySelector("[data-faq-question]")?.textContent?.trim() ?? "",
    a: item.querySelector("[data-faq-answer]")?.textContent?.trim() ?? "",
  }));
  const tagged = Array.from(doc.querySelectorAll('script[type="application/ld+json"][data-regional-faq-schema]'))
    .map((node) => JSON.parse(node.textContent ?? ""));
  const allFaqs = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'))
    .flatMap((node) => {
      try {
        const value = JSON.parse(node.textContent ?? "");
        return Array.isArray(value) ? value : [value];
      } catch {
        return [];
      }
    }).filter((schema) => schema?.["@type"] === "FAQPage");
  return { visible, tagged, allFaqs };
}

async function readFAQ(page: Page, path: string): Promise<{ questions: string[]; raw: string }> {
  const response = await page.goto(`${path}?e2e=1`, { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  // Um script inerte não é visível. Exigimos presença no HTML bruto e que o
  // payload completo permaneça no DOM após o mount, sem depender de timeout.
  const raw = await page.evaluate(snapshotFaq, await response!.text());
  expect(raw.visible.length).toBeGreaterThan(0);
  expect(raw.visible.every(({ q, a }) => q.trim().length > 3 && a.trim().length > 0)).toBe(true);
  expect(raw.tagged).toHaveLength(1);
  expect(raw.allFaqs).toEqual(raw.tagged);
  const schema = raw.tagged[0];
  expect(schema["@context"]).toBe("https://schema.org");
  expect(schema["@type"]).toBe("FAQPage");
  expect(schema.mainEntity).toEqual(raw.visible.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })));
  await page.waitForFunction(() => Boolean(window.__PDT_E2E__));
  await expect(page.locator('script[type="application/ld+json"][data-regional-faq-schema]')).toHaveCount(1);
  const hydrated = await page.evaluate(snapshotFaq, null);
  expect(hydrated).toEqual(raw);
  return { questions: raw.visible.map(({ q }) => q), raw: JSON.stringify(schema) };
}

const CITY_A = "/atendimento-nacional/sao-paulo";
const CITY_B = "/atendimento-nacional/rio-de-janeiro";
const BAIRRO_A = "/atendimento-nacional/sao-paulo/pinheiros";
const BAIRRO_B = "/atendimento-nacional/sao-paulo/moema";

test("CidadeNacional renderiza FAQPage JSON-LD válido", async ({ page }) => {
  const { questions, raw } = await readFAQ(page, CITY_A);
  expect(questions.length, "FAQPage deve ter perguntas").toBeGreaterThan(0);
  expect(raw).toContain("FAQPage");
  for (const q of questions) expect(q.trim().length).toBeGreaterThan(3);
});

test("BairroNacional renderiza FAQPage JSON-LD válido", async ({ page }) => {
  const { questions } = await readFAQ(page, BAIRRO_A);
  expect(questions.length).toBeGreaterThan(0);
});

test("FAQPage muda entre cidades diferentes", async ({ page }) => {
  const a = await readFAQ(page, CITY_A);

  const b = await readFAQ(page, CITY_B);

  expect(a.questions.length).toBeGreaterThan(0);
  expect(b.questions.length).toBeGreaterThan(0);
  // Conteúdo localizado deve diferir (nome da cidade aparece nas respostas).
  expect(a.raw).not.toBe(b.raw);
});

test("FAQPage muda entre bairros da mesma cidade", async ({ page }) => {
  const a = await readFAQ(page, BAIRRO_A);

  const b = await readFAQ(page, BAIRRO_B);

  expect(a.raw).not.toBe(b.raw);
});
