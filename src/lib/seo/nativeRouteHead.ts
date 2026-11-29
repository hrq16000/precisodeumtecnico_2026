import { COMPANY } from "@/data/companyInfo";
import { resolveOgImage } from "./ogImage";
import { resolveSeoText } from "./seoText";

const BASE = COMPANY.website;
const BRAND = "Preciso de Um Técnico";
const CONTEXT = "https://schema.org";

type NativeRouteSeo = {
  title: string;
  description: string;
  canonical: string;
  type?: "website" | "article" | "service";
  keywords?: string;
  breadcrumbs?: { name: string; url: string }[];
  faq?: { question: string; answer: string }[];
  service?: { name: string; description?: string; areaServed?: string; priceMinBRL?: number };
  schema?: object;
  structuredData?: object[];
  noindex?: boolean;
  explicitWebPage?: boolean;
};

/** Head nativo de rotas migradas: uma fonte no SSR e na navegação SPA. */
export function buildNativeRouteHead({ title, description, canonical, type = "website", keywords, breadcrumbs = [], faq = [], service, schema, structuredData, noindex = false, explicitWebPage }: NativeRouteSeo) {
  const { fullTitle, metaDescription } = resolveSeoText(title, description);
  const image = resolveOgImage(canonical);
  const schemas: object[] = structuredData ? [...structuredData] : schema ? [schema] : [];
  if (breadcrumbs.length > 0) schemas.push({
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
    ...(breadcrumbs.length ? { breadcrumb: { "@type": "BreadcrumbList", name: fullTitle } } : {}),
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
      { name: "robots", content: noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large" },
      ...(noindex ? [{ name: "googlebot", content: "noindex, nofollow" }] : []),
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
