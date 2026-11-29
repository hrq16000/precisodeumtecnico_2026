import { createFileRoute } from "@tanstack/react-router";
import ServicoCidade from "@/pages/ServicoCidade";
import { cityServiceFaqHead } from "@/lib/seo/cityServiceFaqHead";

export const Route = createFileRoute("/servico-em/$city/$service")({
  head: ({ params }) => cityServiceFaqHead(params.city, params.service),
  component: ServicoCidade,
});
