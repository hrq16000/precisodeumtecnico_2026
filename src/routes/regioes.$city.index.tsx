import { createFileRoute } from "@tanstack/react-router";
import RegiaoDetalhe from "@/pages/RegiaoDetalhe";
import { getCityBySlug } from "@/data/regions";
import { buildCityFaqs } from "@/data/localFaq";
import { faqPageHead } from "@/lib/seo/cityServiceFaqHead";

export const Route = createFileRoute("/regioes/$city/")({
  head: ({ params }) => {
    const cityData = getCityBySlug(params.city);
    if (!cityData) return {};
    return faqPageHead(buildCityFaqs({
      cityName: cityData.name,
      neighborhoods: cityData.neighborhoods,
      serviceAreas: cityData.serviceAreas,
      description: cityData.description,
    }));
  },
  component: RegiaoDetalhe,
});
