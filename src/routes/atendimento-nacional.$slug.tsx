import { createFileRoute } from "@tanstack/react-router";
import CidadeNacional from "@/pages/CidadeNacional";

export const Route = createFileRoute("/atendimento-nacional/$slug")({
  loader: ({ params }) => import("@/lib/seo/nationalCityHead").then(({ buildNationalCityHead }) => buildNationalCityHead(params.slug)),
  head: ({ loaderData }) => loaderData ?? {},
  component: CidadeNacional,
});
