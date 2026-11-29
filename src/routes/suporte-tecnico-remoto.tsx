import { createFileRoute } from "@tanstack/react-router";
import { keywordServiceHead } from "@/lib/seo/catalogRouteHead";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/suporte-tecnico-remoto")({
  head: () => keywordServiceHead("suporte-tecnico-remoto"),
  component: () => <KeywordServicePage slug="suporte-tecnico-remoto" />,
});
