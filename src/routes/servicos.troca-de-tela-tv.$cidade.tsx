import { createFileRoute } from "@tanstack/react-router";
import ServicoCidadeRegiao from "@/pages/ServicoCidadeRegiao";

export const Route = createFileRoute("/servicos/troca-de-tela-tv/$cidade")({
  loader: ({ params }) => import("@/lib/seo/cityServiceFaqHead").then(({ regionalServiceFaqHead }) => regionalServiceFaqHead("troca-de-tela-tv", params.cidade)),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <ServicoCidadeRegiao service="troca-de-tela-tv" />,
});
