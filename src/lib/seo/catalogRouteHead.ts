import { COMPANY } from "@/data/companyInfo";
import { ENTERPRISE_GUIDES } from "@/data/enterpriseGuides";
import { ENTERPRISE_LANDINGS } from "@/data/enterpriseLandings";
import { KEYWORD_SERVICE_BY_SLUG } from "@/data/keywordServices";
import { PRICING } from "@/data/pricingPolicy";
import { resolveOgImage } from "./ogImage";
import { resolveSeoText } from "./seoText";

const BASE = COMPANY.website;
const BRAND = "Preciso de Um Técnico";
const CONTEXT = "https://schema.org";

type CatalogSeo = {
  title: string;
  description: string;
  canonical: string;
  type: "website" | "article" | "service";
  keywords?: string;
  breadcrumbs: { name: string; url: string }[];
  faq: { question: string; answer: string }[];
  service?: { name: string; description?: string; areaServed?: string; priceMinBRL?: number };
  schema?: object;
  explicitWebPage?: boolean;
};

/** Proprietário único de meta e JSON-LD para as duas famílias estáticas migradas. */
function catalogHead({ title, description, canonical, type, keywords, breadcrumbs, faq, service, schema, explicitWebPage }: CatalogSeo) {
  const { fullTitle, metaDescription } = resolveSeoText(title, description);
  const image = resolveOgImage(canonical);
  const schemas: object[] = schema ? [schema] : [];
  schemas.push({
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, i) => ({
      "@type": "ListItem", position: i + 1, name: b.name, item: b.url,
    })),
  });
  if (service) schemas.push({
    "@context": CONTEXT,
    "@type": "Service",
    name: service.name,
    description: service.description,
    areaServed: service.areaServed ?? "Curitiba e Região Metropolitana",
    provider: { "@type": "LocalBusiness", name: BRAND },
    ...(service.priceMinBRL ? {
      offers: { "@type": "Offer", price: service.priceMinBRL, priceCurrency: "BRL", availability: "https://schema.org/InStock" },
    } : {}),
  });
  if (faq.length > 0) schemas.push({
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  });
  if (!explicitWebPage) schemas.push({
    "@context": CONTEXT, "@type": "WebPage", "@id": `${canonical}#webpage`,
    url: canonical, name: fullTitle, description: metaDescription, inLanguage: "pt-BR",
    isPartOf: { "@type": "WebSite", name: BRAND, url: BASE },
    breadcrumb: { "@type": "BreadcrumbList", name: fullTitle },
  });
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: metaDescription },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: metaDescription },
      { property: "og:type", content: type },
      { property: "og:url", content: canonical },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: fullTitle },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: BRAND },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: metaDescription },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: fullTitle },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: BRAND },
      { name: "geo.region", content: "BR-PR" },
      { name: "geo.placename", content: "Curitiba" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: schemas.map((value) => ({
      type: "application/ld+json", children: JSON.stringify(value).replace(/</g, "\\u003c"),
    })),
  };
}

export function keywordServiceHead(slug: string) {
  if (!Object.hasOwn(KEYWORD_SERVICE_BY_SLUG, slug)) return {};
  const page = KEYWORD_SERVICE_BY_SLUG[slug];
  const canonical = `${BASE}/${page.slug}`;
  return catalogHead({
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
  return catalogHead({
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
