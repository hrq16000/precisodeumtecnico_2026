import { createFileRoute } from "@tanstack/react-router";
import ServicoCidadeRegiao from "@/pages/ServicoCidadeRegiao";
import { regionalServiceFaqHead } from "@/lib/seo/cityServiceFaqHead";

export const Route = createFileRoute("/servicos/reparo-smart-tv/$cidade")({
  head: ({ params }) => regionalServiceFaqHead("reparo-smart-tv", params.cidade),
  component: () => <ServicoCidadeRegiao service="reparo-smart-tv" />,
});
