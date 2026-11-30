import { createFileRoute } from "@tanstack/react-router";
import ServicoCidadeRegiao from "@/pages/ServicoCidadeRegiao";
import { regionalServiceFaqHead } from "@/lib/seo/cityServiceFaqHead";

export const Route = createFileRoute("/servicos/troca-de-tela-tv/$cidade")({
  head: ({ params }) => regionalServiceFaqHead("troca-de-tela-tv", params.cidade),
  component: () => <ServicoCidadeRegiao service="troca-de-tela-tv" />,
});
