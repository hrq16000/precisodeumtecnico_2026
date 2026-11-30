import { createFileRoute } from "@tanstack/react-router";
import ServicoCidade from "@/pages/ServicoCidade";

export const Route = createFileRoute("/servico-em/$city/$service")({
  loader: ({ params }) => import("@/lib/seo/cityServiceFaqHead").then(({ cityServiceFaqHead }) => cityServiceFaqHead(params.city, params.service)),
  head: ({ loaderData }) => loaderData ?? {},
  component: ServicoCidade,
});
