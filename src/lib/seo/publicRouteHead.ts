import { COMPANY } from "@/data/companyInfo";
import { homeFaqs } from "@/data/homeFaqs";
import { servicosFaqs } from "@/data/servicosFaqs";
import { MODALITY_LABELS, obrigadoFaqs, parseObrigadoModality } from "@/data/obrigadoContent";
import { servicesData } from "@/data/services";
import { PRICING } from "@/data/pricingPolicy";
import { buildReviewsSchema } from "@/data/testimonials";
import { buildLocalBusinessSchema } from "@/lib/schema/localBusiness";
import { buildOrganizationSchema, buildPersonSchema } from "@/lib/schema/organization";
import { buildNativeRouteHead } from "./nativeRouteHead";

const BASE = COMPANY.website;
const crumbs = (name: string, canonical: string) => [
  { name: "Início", url: BASE + "/" },
  { name, url: canonical },
];

export function homeHead() {
  const reviews = buildReviewsSchema();
  return buildNativeRouteHead({
    title: "Preciso de Um Técnico | Assistência Técnica Curitiba 24h",
    description: "Técnico em Curitiba e região no mesmo dia: informática, notebooks, CFTV, elétrica e ar-condicionado. Orçamento antes do reparo. Visita de inspeção de até 20 minutos.",
    canonical: BASE,
    faq: homeFaqs,
    service: {
      name: "Assistência técnica em Curitiba e Região Metropolitana",
      description: "Informática, notebooks, redes Wi-Fi, CFTV, elétrica e ar-condicionado com orçamento informado antes da execução.",
      priceMinBRL: PRICING.benchDiagnosis.priceBRL,
      areaServed: "Curitiba e Região Metropolitana",
    },
    structuredData: [
      buildLocalBusinessSchema({ url: BASE }),
      buildOrganizationSchema(),
      buildPersonSchema(),
      ...(reviews ? [reviews] : []),
    ],
  });
}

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

export function sobreHead() {
  const canonical = BASE + "/sobre";
  return buildNativeRouteHead({
    title: "Sobre Nós | Preciso de Um Técnico",
    description: "Conheça a maior rede de técnicos especializados de Curitiba e Região Metropolitana. Nossa história, missão, valores e compromisso com a qualidade.",
    canonical,
    breadcrumbs: crumbs("Sobre", canonical),
  });
}

export function obrigadoHead(value: unknown) {
  const canonical = BASE + "/obrigado";
  const label = MODALITY_LABELS[parseObrigadoModality(value)];
  return buildNativeRouteHead({
    title: "Obrigado! Recebemos sua solicitação | Preciso de Um Técnico",
    description: `Solicitação enviada (${label.toLowerCase()}). Veja os próximos passos, prazos e as regras de orçamento pré-aprovado do atendimento técnico em Curitiba e região.`,
    canonical,
    breadcrumbs: crumbs("Obrigado", canonical),
    faq: obrigadoFaqs,
  });
}

export function notFoundHead(pathname: string) {
  // Concatenar a origem fixa evita canonicals externos; excluir query e hash.
  const canonical = BASE + "/" + pathname.split(/[?#]/, 1)[0].replace(/^\/+/, "");
  return buildNativeRouteHead({
    title: "Página Não Encontrada | Preciso de Um Técnico",
    description: "A página que você está procurando não foi encontrada. Volte para a página inicial ou entre em contato conosco.",
    canonical,
    noindex: true,
  });
}
