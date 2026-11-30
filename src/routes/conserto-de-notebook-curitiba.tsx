import { createFileRoute } from "@tanstack/react-router";
import { keywordServiceHead } from "@/lib/seo/catalogRouteHead";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/conserto-de-notebook-curitiba")({
  head: () => keywordServiceHead("conserto-de-notebook-curitiba"),
  component: () => <KeywordServicePage slug="conserto-de-notebook-curitiba" />,
});
