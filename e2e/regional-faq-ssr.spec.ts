import { test, expect } from "@playwright/test";

const cases = [
  // Divergências reproduzidas no relatório FAQ_STRICT da CI 46269880466.
  "/servico-em-nacional/rio-de-janeiro/ipanema/recuperacao-dados",
  "/servico-em-nacional/rio-de-janeiro/botafogo/recuperacao-dados",
  "/servico-em-nacional/rio-de-janeiro/barra-da-tijuca/informatica",
  "/servico-em-nacional/rio-de-janeiro/barra-da-tijuca/recuperacao-dados",
  // Páginas de controle do mesmo componente, aprovadas no relatório anterior.
  "/atendimento-nacional/sao-paulo/itaim-bibi",
  "/atendimento-nacional/rio-de-janeiro/tijuca",
];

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

for (const path of cases) {
  test(`regional FAQ: SSR e hidratação — ${path}`, async ({ page }) => {
    const res = await page.goto(`${path}?e2e=1`, { waitUntil: "domcontentloaded" });
    expect(res?.status()).toBe(200);

    const raw = await page.evaluate(snapshotFaq, await res!.text());
    expect(raw.visible.length).toBeGreaterThan(0);
    expect(raw.visible.every(({ q, a }) => q.length > 0 && a.length > 0)).toBe(true);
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
    const hydrated = await page.evaluate(snapshotFaq, null);
    expect(hydrated).toEqual(raw);
  });
}
