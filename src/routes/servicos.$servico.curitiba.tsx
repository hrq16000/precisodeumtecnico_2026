import { createFileRoute } from "@tanstack/react-router";
import ServicoCuritibaContratacao from "@/pages/ServicoCuritibaContratacao";
import { getCuritibaServiceLocal } from "@/data/curitibaServiceLocal";
import { faqPageHead } from "@/lib/seo/cityServiceFaqHead";

export const Route = createFileRoute("/servicos/$servico/curitiba")({
  head: ({ params }) => faqPageHead(getCuritibaServiceLocal(params.servico)?.faqs ?? []),
  component: ServicoCuritibaContratacao,
});
