import { createFileRoute } from "@tanstack/react-router";
import ServicoCidadeRegiao from "@/pages/ServicoCidadeRegiao";

export const Route = createFileRoute("/servicos/reparo-smart-tv/$cidade")({
  loader: ({ params }) => import("@/lib/seo/cityServiceFaqHead").then(({ regionalServiceFaqHead }) => regionalServiceFaqHead("reparo-smart-tv", params.cidade)),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <ServicoCidadeRegiao service="reparo-smart-tv" />,
});
