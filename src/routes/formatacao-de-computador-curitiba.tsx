import { createFileRoute } from "@tanstack/react-router";
import { keywordServiceHead } from "@/lib/seo/catalogRouteHead";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/formatacao-de-computador-curitiba")({
  head: () => keywordServiceHead("formatacao-de-computador-curitiba"),
  component: () => <KeywordServicePage slug="formatacao-de-computador-curitiba" />,
});
