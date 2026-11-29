import { test, expect } from "@playwright/test";
import { getJsonLdBlocks, findByType } from "./utils/jsonld";

/**
 * Rodada 27.7 — Contratos automatizados por bairro de São José dos Pinhais.
 * Valida os 6 bairros de SJP para ambos os serviços:
 *  - HTTP 200 + H1 com nome do bairro + serviço
 *  - Bloco FAQ/triagem visível (accordion + CTA)
 *  - JSON-LD Service com areaServed contendo o bairro + "São José dos Pinhais"
 *  - JSON-LD BreadcrumbList com 4 níveis (Início > pai > cidade > bairro)
 *  - JSON-LD FAQPage com pelo menos 3 perguntas
 */

const BAIRROS_SJP = [
  { slug: "centro", nome: "Centro" },
  { slug: "afonso-pena", nome: "Afonso Pena" },
  { slug: "cidade-jardim", nome: "Cidade Jardim" },
  { slug: "guatupe", nome: "Guatupê" },
  { slug: "sao-cristovao", nome: "São Cristóvão" },
  { slug: "boneca-do-iguacu", nome: "Boneca do Iguaçu" },
] as const;

const SERVICES = [
  { key: "reparo-smart-tv", label: "Reparo de Smart TV", minFaq: 3 },
  { key: "configuracao-wifi", label: "Configuração de Wi-Fi", minFaq: 3 },
] as const;

for (const svc of SERVICES) {
  for (const b of BAIRROS_SJP) {
    test(`bairro SJP: ${svc.key} × ${b.slug}`, async ({ page }) => {
      const res = await page.goto(`/servicos/${svc.key}/sao-jose-dos-pinhais/${b.slug}?e2e=1`, {
        waitUntil: "domcontentloaded",
      });
      expect(res?.status(), "http status").toBe(200);
      // Parse the actual document response, not the hydrated DOM: crawlers
      // must receive these three route-specific schemas with JS disabled.
      const html = await res!.text();
      const ssrSchemas = await page.evaluate((source) => {
        const document = new DOMParser().parseFromString(source, "text/html");
        return Array.from(document.querySelectorAll('script[type="application/ld+json"][data-bairro-schema]'))
          .map((node) => JSON.parse(node.textContent ?? ""));
      }, html);
      expect(ssrSchemas.map((schema) => schema["@type"]).sort()).toEqual(["BreadcrumbList", "FAQPage", "Service"]);
      const ssrService = ssrSchemas.find((schema) => schema["@type"] === "Service");
      expect(ssrService?.areaServed?.name).toContain(b.nome);
      expect(ssrService?.areaServed?.name).toContain("São José dos Pinhais");
      expect(ssrService?.serviceType).toContain(svc.label);
      expect(ssrService?.url).toBe(`https://precisodeumtecnico.com/servicos/${svc.key}/sao-jose-dos-pinhais/${b.slug}`);

      const h1 = await page.locator("h1").first().textContent();
      expect(h1, "H1").toContain(svc.label);
      expect(h1, "H1").toContain(b.nome);

      await expect(page.locator('[data-testid="faq-accordion"]')).toBeVisible();
      await expect(page.locator('[data-testid="cta-triage-hero"]').first()).toBeVisible();

      // O bridge existente sinaliza o mount; não basta contar markup pré-hidratação.
      await page.waitForFunction(() => Boolean(window.__PDT_E2E__));
      // O React mantém exatamente os mesmos três blocos após hidratação.
      const routeSchemas = page.locator('script[type="application/ld+json"][data-bairro-schema]');
      await expect(routeSchemas).toHaveCount(3);
      expect(await routeSchemas.evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? ""))))
        .toEqual(ssrSchemas);
      const blocks = await getJsonLdBlocks(page);
      const service = findByType<Record<string, unknown>>(blocks, "Service");
      const breadcrumb = findByType<Record<string, unknown>>(blocks, "BreadcrumbList");
      const faq = findByType<Record<string, unknown>>(blocks, "FAQPage");

      expect(service, "Service JSON-LD").toBeTruthy();
      expect(breadcrumb, "BreadcrumbList JSON-LD").toBeTruthy();
      expect(faq, "FAQPage JSON-LD").toBeTruthy();

      const area = (service as { areaServed?: { name?: string } })?.areaServed;
      const areaName = area?.name ?? "";
      expect(areaName, "areaServed.name").toContain(b.nome);
      expect(areaName, "areaServed.name (cidade)").toContain("São José dos Pinhais");

      const items = (breadcrumb as { itemListElement?: unknown[] }).itemListElement ?? [];
      expect(items.length, "breadcrumb depth (Início > pai > cidade > bairro)").toBeGreaterThanOrEqual(4);

      const mainEntity = (faq as { mainEntity?: unknown[] }).mainEntity ?? [];
      expect(mainEntity.length, "FAQ min items").toBeGreaterThanOrEqual(svc.minFaq);
    });
  }
}
