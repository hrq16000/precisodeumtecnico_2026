import { COMPANY } from "@/data/companyInfo";
import { ENTERPRISE_GUIDES } from "@/data/enterpriseGuides";
import { ENTERPRISE_LANDINGS } from "@/data/enterpriseLandings";
import { KEYWORD_SERVICE_BY_SLUG } from "@/data/keywordServices";
import { PRICING } from "@/data/pricingPolicy";
import { buildNativeRouteHead } from "./nativeRouteHead";

const BASE = COMPANY.website;
const CONTEXT = "https://schema.org";

export function keywordServiceHead(slug: string) {
  if (!Object.hasOwn(KEYWORD_SERVICE_BY_SLUG, slug)) return {};
  const page = KEYWORD_SERVICE_BY_SLUG[slug];
  const canonical = `${BASE}/${page.slug}`;
  return buildNativeRouteHead({
    title: page.title, description: page.description, canonical, type: "website",
    keywords: `${page.keyword}, ${page.h1.toLowerCase()}, assistência técnica ${page.city}`,
    breadcrumbs: [{ name: "Início", url: `${BASE}/` }, { name: "Serviços", url: `${BASE}/servicos` }, { name: page.keyword, url: canonical }],
    service: {
      name: page.h1, description: page.description,
      priceMinBRL: PRICING.benchDiagnosis.priceBRL,
      areaServed: page.city === "Brasil" ? "Brasil" : "Curitiba e Região Metropolitana",
    },
    faq: page.faq,
  });
}

export function enterpriseGuideHead(slug: string) {
  const guide = [...ENTERPRISE_GUIDES, ...ENTERPRISE_LANDINGS].find((g) => g.slug === slug);
  if (!guide) return {};
  const canonical = `${BASE}${guide.path}`;
  const landing = ENTERPRISE_LANDINGS.some((g) => g.slug === slug);
  const institutional = slug === "seguranca-dos-dados";
  const schema = landing ? {
    "@context": CONTEXT, "@type": "WebPage", "@id": `${canonical}#webpage`,
    name: guide.title, description: guide.metaDescription, url: canonical, inLanguage: "pt-BR",
    isPartOf: { "@type": "WebSite", name: "Preciso de um Técnico", url: `${BASE}/` },
  } : guide.serviceSchema ? undefined : {
    "@context": CONTEXT, "@type": "Article", headline: guide.title,
    description: guide.metaDescription, mainEntityOfPage: canonical, inLanguage: "pt-BR",
    author: { "@type": "Organization", name: "Preciso de um Técnico" },
    publisher: { "@type": "Organization", name: "Preciso de um Técnico" }, articleSection: "Guias empresariais",
  };
  return buildNativeRouteHead({
    title: guide.metaTitle, description: guide.metaDescription, canonical,
    type: institutional ? "website" : guide.serviceSchema ? "service" : "article",
    breadcrumbs: [
      { name: "Início", url: `${BASE}/` },
      ...(landing ? [{ name: "Empresas", url: `${BASE}/servicos/suporte-tecnico-empresarial` }] : []),
      { name: guide.title, url: canonical },
    ],
    faq: guide.faq, service: institutional ? undefined : guide.serviceSchema,
    schema, explicitWebPage: landing,
  });
}
