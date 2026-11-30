import { createFileRoute } from "@tanstack/react-router";
import { buildNationalCityHead } from "@/lib/seo/nationalCityHead";
import CidadeNacional from "@/pages/CidadeNacional";

export const Route = createFileRoute("/atendimento-nacional/$slug")({
  head: ({ params }) => buildNationalCityHead(params.slug) ?? {},
  component: CidadeNacional,
});
