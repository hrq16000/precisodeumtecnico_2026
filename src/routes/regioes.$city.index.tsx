import { createFileRoute } from "@tanstack/react-router";
import RegiaoDetalhe from "@/pages/RegiaoDetalhe";

export const Route = createFileRoute("/regioes/$city/")({
  loader: ({ params }) => import("@/lib/seo/cityServiceFaqHead").then(({ cityFaqHead }) => cityFaqHead(params.city)),
  head: ({ loaderData }) => loaderData ?? {},
  component: RegiaoDetalhe,
});
