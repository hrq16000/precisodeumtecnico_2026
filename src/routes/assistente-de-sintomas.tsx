import { createFileRoute } from "@tanstack/react-router";
import AssistenteSintomas from "@/pages/AssistenteSintomas";
import { staticRouteHead, SYMPTOM_ASSISTANT_SEO } from "@/lib/seo/routeSeo";

export const Route = createFileRoute("/assistente-de-sintomas")({
  head: () => staticRouteHead(SYMPTOM_ASSISTANT_SEO),
  component: AssistenteSintomas,
});
