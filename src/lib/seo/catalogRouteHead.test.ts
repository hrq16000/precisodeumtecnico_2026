import { describe, expect, it } from "vitest";
import { COMPANY } from "@/data/companyInfo";
import { ENTERPRISE_GUIDES } from "@/data/enterpriseGuides";
import { ENTERPRISE_LANDINGS } from "@/data/enterpriseLandings";
import { KEYWORD_SERVICE_PAGES } from "@/data/keywordServices";
import { PRICING } from "@/data/pricingPolicy";
import { enterpriseGuideHead, keywordServiceHead } from "./catalogRouteHead";
import { resolveSeoText } from "./seoText";
import { resolveOgImage } from "./ogImage";

const routes = [
  ...KEYWORD_SERVICE_PAGES.map((p) => ({
    slug: p.slug, path: `/${p.slug}`, title: p.title, description: p.description, faq: p.faq,
    head: keywordServiceHead(p.slug), service: true, article: false, price: PRICING.benchDiagnosis.priceBRL,
  })),
  ...[...ENTERPRISE_GUIDES, ...ENTERPRISE_LANDINGS].map((p) => ({
    slug: p.slug, path: p.path, title: p.metaTitle, description: p.metaDescription, faq: p.faq,
    head: enterpriseGuideHead(p.slug), service: !!p.serviceSchema && p.slug !== "seguranca-dos-dados",
    article: !ENTERPRISE_LANDINGS.some((landing) => landing.slug === p.slug) && !p.serviceSchema, price: undefined,
  })),
];

describe("head nativo de páginas empresariais e keywords", () => {
  for (const route of routes) {
    it(`preserva o contrato de ${route.path}`, () => {
      const canonical = COMPANY.website + route.path;
      const expected = resolveSeoText(route.title, route.description);
      const meta = route.head.meta!;
      expect(meta.filter((m) => "title" in m)).toEqual([{ title: expected.fullTitle }]);
      expect(meta.filter((m) => m.name === "description")).toEqual([{ name: "description", content: expected.metaDescription }]);
      expect(meta.filter((m) => m.property === "og:image")).toEqual([{ property: "og:image", content: resolveOgImage(canonical) }]);
      expect(route.head.links).toEqual([{ rel: "canonical", href: canonical }]);

      const schemas = route.head.scripts!.map((s) => JSON.parse(s.children));
      const types = schemas.map((s) => s["@type"]);
      expect(new Set(types).size).toBe(types.length);
      expect(types).toEqual(expect.arrayContaining(["WebPage", "BreadcrumbList", "FAQPage"]));
      expect(types.includes("Service")).toBe(route.service);
      expect(types.includes("Article")).toBe(route.article);
      expect(schemas.find((s) => s["@type"] === "WebPage").url).toBe(canonical);
      const crumbs = schemas.find((s) => s["@type"] === "BreadcrumbList").itemListElement;
      expect(crumbs.map((c: { position: number }) => c.position)).toEqual(crumbs.map((_: unknown, i: number) => i + 1));
      expect(crumbs.at(-1).item).toBe(canonical);
      const faq = schemas.find((s) => s["@type"] === "FAQPage");
      expect(faq.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => ({ question: q.name, answer: q.acceptedAnswer.text }))).toEqual(route.faq);
      if (route.price !== undefined) {
        expect(schemas.find((s) => s["@type"] === "Service").offers.price).toBe(route.price);
      }
    });
  }
  it("mantém titles e descriptions distintos e não gera head em slugs desconhecidos", () => {
    const text = routes.map((route) => resolveSeoText(route.title, route.description));
    expect(new Set(text.map((v) => v.fullTitle)).size).toBe(routes.length);
    expect(new Set(text.map((v) => v.metaDescription)).size).toBe(routes.length);
    expect(keywordServiceHead("__proto__")).toEqual({});
    expect(enterpriseGuideHead("inexistente")).toEqual({});
  });
});
