import { citiesData } from "@/data/regions";
import { servicesData } from "@/data/services";

/**
 * O FAQ de /servico-em/:city/:service é o catálogo curado do serviço.
 * Emiti-lo no head nativo garante disponibilidade no HTML SSR sem Helmet.
 */
export function faqPageHead(faqs: readonly { question: string; answer: string }[]) {
  if (faqs.length === 0) return {};

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return {
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schema).replace(/</g, "\\u003c"),
      },
    ],
  };
}

export function cityServiceFaqHead(city: string, service: string) {
  if (!Object.hasOwn(citiesData, city) || !Object.hasOwn(servicesData, service)) {
    return {};
  }
  return faqPageHead(servicesData[service].faqs);
}
