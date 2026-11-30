import { citiesData, getCityBySlug } from "@/data/regions";
import { buildCityFaqs } from "@/data/localFaq";
import { getCuritibaServiceLocal } from "@/data/curitibaServiceLocal";
import { servicesData } from "@/data/services";
import { CIDADE_SERVICO_META, getCidadeRegiao, type CidadeServicoKey } from "@/data/cidadesRegiao";
import { getSymptomBySlug } from "@/data/symptoms";

/**
 * Emite exclusivamente FAQs fornecidas pelo catálogo ou conteúdo real da rota.
 * O head nativo garante disponibilidade no HTML SSR sem Helmet.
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

/** FAQ das páginas regionais de serviço, usando a mesma fonte do acordeão visível. */
export function regionalServiceFaqHead(service: CidadeServicoKey, city: string) {
  if (!getCidadeRegiao(city)) return {};
  const symptom = getSymptomBySlug(CIDADE_SERVICO_META[service].symptomSlug);
  if (!symptom) return {};
  return faqPageHead(symptom.faq.map(({ q, a }) => ({ question: q, answer: a })));
}

/** Route-local FAQ, retaining the same checks and content as the original head. */
export function cityFaqHead(city: string) {
  if (!Object.hasOwn(citiesData, city)) return {};
  const cityData = getCityBySlug(city);
  if (!cityData) return {};
  return faqPageHead(buildCityFaqs({
    cityName: cityData.name,
    neighborhoods: cityData.neighborhoods,
    serviceAreas: cityData.serviceAreas,
    description: cityData.description,
  }));
}

export function curitibaServiceFaqHead(service: string) {
  return faqPageHead(getCuritibaServiceLocal(service)?.faqs ?? []);
}
