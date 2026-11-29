import { getNationalCityBySlug } from "@/data/nationalCities";
import { buildNativeRouteHead } from "./nativeRouteHead";

/** Apenas cidades habilitadas; o fallback da rota inválida mantém seu próprio head. */
export function buildNationalCityHead(slug: string) {
  const city = getNationalCityBySlug(slug);
  if (!city) return undefined;
  const url = `https://precisodeumtecnico.com/atendimento-nacional/${city.slug}`;
  const ogImage = `https://precisodeumtecnico.com/og/cidade/${city.slug}.jpg`;
  const title = `Técnico em ${city.name} - ${city.state} | Rede de Parceiros | Preciso de Um Técnico`;
  const description = `Precisa de um técnico em ${city.name} (${city.stateName})? Acionamos um prestador parceiro homologado para informática, redes, CFTV, elétrica, ar-condicionado e mais. Orçamento via WhatsApp 24h.`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://precisodeumtecnico.com/" },
      { "@type": "ListItem", position: 2, name: "Atendimento Nacional", item: "https://precisodeumtecnico.com/atendimento-nacional" },
      { "@type": "ListItem", position: 3, name: `${city.name} - ${city.state}`, item: url },
    ],
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Assistência Técnica em ${city.name} - ${city.state}`,
    description,
    image: ogImage,
    provider: {
      "@type": "Organization",
      name: "Preciso de Um Técnico",
      url: "https://precisodeumtecnico.com",
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: { "@type": "State", name: city.stateName, addressCountry: "BR" },
    },
    serviceType: "Assistência técnica em informática, redes, CFTV, elétrica e ar-condicionado",
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: "99.99",
      availability: "https://schema.org/InStock",
      url,
    },
  };

  // A sede institucional já está no head raiz. A rede de parceiros é
  // representada pela área do Service, não por uma filial física inventada.
  const head = buildNativeRouteHead({
    title,
    description,
    canonical: url,
    type: "service",
    keywords: `técnico em ${city.name}, assistência técnica ${city.name}, técnico informática ${city.name} ${city.state}, suporte ti ${city.name}`,
    structuredData: [breadcrumb, service],
  });
  return {
    ...head,
    links: [...head.links, {
      rel: "preload",
      as: "image",
      href: `/hero/cidade/${city.slug}-1200.webp`,
      imageSrcSet: `/hero/cidade/${city.slug}-800.webp 800w, /hero/cidade/${city.slug}-1200.webp 1200w, /hero/cidade/${city.slug}-1600.webp 1600w`,
      imageSizes: "100vw",
      type: "image/webp",
      fetchPriority: "high" as const,
    }],
  };
}
