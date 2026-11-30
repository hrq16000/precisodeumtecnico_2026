import { createFileRoute } from "@tanstack/react-router";
import ServicoCidadeRegiao from "@/pages/ServicoCidadeRegiao";
import { regionalServiceFaqHead } from "@/lib/seo/cityServiceFaqHead";

export const Route = createFileRoute("/servicos/configuracao-wifi/$cidade")({
  head: ({ params }) => regionalServiceFaqHead("configuracao-wifi", params.cidade),
  component: () => <ServicoCidadeRegiao service="configuracao-wifi" />,
});
