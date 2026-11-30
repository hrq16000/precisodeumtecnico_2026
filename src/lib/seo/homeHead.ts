import { COMPANY } from "@/data/companyInfo";
import { PRICING } from "@/data/pricingPolicy";
import { homeFaqs } from "@/data/homeFaqs";
import { buildReviewsSchema } from "@/data/testimonials";
import { buildLocalBusinessSchema } from "@/lib/schema/localBusiness";
import { buildOrganizationSchema, buildPersonSchema } from "@/lib/schema/organization";
import { resolveOgImage } from "@/lib/seo/ogImage";

/** Home owns its SSR metadata; no second Helmet emission after hydration. */
export function homeHead() {
  const title = "Preciso de Um Técnico | Assistência Técnica Curitiba 24h";
  const description = "Assistência técnica em Curitiba e região: informática, notebooks, CFTV, elétrica e ar-condicionado. Orçamento informado antes do reparo.";
  const canonical = COMPANY.website;
  const image = resolveOgImage(canonical);
  const reviews = buildReviewsSchema();
  const schemas = [
    buildLocalBusinessSchema({ url: canonical }),
    buildOrganizationSchema(),
    buildPersonSchema(),
    ...(reviews ? [reviews] : []),
    {
      "@context": "https://schema.org", "@type": "Service",
      name: "Assistência técnica em Curitiba e Região Metropolitana",
      description: "Informática, notebooks, redes Wi-Fi, CFTV, elétrica e ar-condicionado com orçamento informado antes da execução.",
      areaServed: "Curitiba e Região Metropolitana",
      offers: { "@type": "Offer", price: PRICING.benchDiagnosis.priceBRL, priceCurrency: "BRL", availability: "https://schema.org/InStock" },
    },
    {
      "@context": "https://schema.org", "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical, name: title, description, inLanguage: "pt-BR",
      isPartOf: { "@type": "WebSite", name: "Preciso de Um Técnico", url: canonical },
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: homeFaqs.map(({ question, answer }) => ({
        "@type": "Question", name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
  return {
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: canonical },
      { property: "og:image", content: image }, { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" }, { property: "og:image:alt", content: title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title }, { name: "twitter:description", content: description },
      { name: "twitter:image", content: image }, { name: "twitter:image:alt", content: title },
      { name: "robots", content: "index, follow, max-image-preview:large" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: schemas.map((schema) => ({ type: "application/ld+json", children: JSON.stringify(schema).replace(/</g, "\\u003c") })),
  };
}