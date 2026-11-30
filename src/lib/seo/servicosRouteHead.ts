import { COMPANY } from "@/data/companyInfo";
import { servicosFaqs } from "@/data/servicosFaqs";
import { servicesData } from "@/data/services";
import { buildLocalBusinessSchema } from "@/lib/schema/localBusiness";
import { buildNativeRouteHead } from "./nativeRouteHead";

const BASE = COMPANY.website;
const crumbs = (name: string, canonical: string) => [
  { name: "Início", url: BASE + "/" },
  { name, url: canonical },
];

export function servicosHead() {
  const canonical = BASE + "/servicos";
  return buildNativeRouteHead({
    title: "Assistência Técnica em Curitiba e Região",
    description: "Escolha o serviço técnico que você precisa: informática, notebooks, CFTV, elétrica, redes, ar-condicionado e mais. Orçamento informado antes da execução.",
    canonical,
    breadcrumbs: crumbs("Serviços", canonical),
    faq: servicosFaqs,
    structuredData: [
      buildLocalBusinessSchema({ url: canonical }),
      {
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "Catálogo de serviços técnicos — Curitiba e Região",
        url: canonical,
        itemListElement: Object.entries(servicesData).slice(0, 24).map(([slug, s], i) => ({
          "@type": "Offer",
          position: i + 1,
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            url: BASE + "/servicos/" + slug,
            areaServed: "Curitiba e Região Metropolitana",
            provider: { "@type": "LocalBusiness", name: "Preciso de Um Técnico" },
          },
        })),
      },
    ],
  });
}
