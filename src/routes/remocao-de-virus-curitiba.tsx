import { createFileRoute } from "@tanstack/react-router";
import { keywordServiceHead } from "@/lib/seo/catalogRouteHead";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/remocao-de-virus-curitiba")({
  head: () => keywordServiceHead("remocao-de-virus-curitiba"),
  component: () => <KeywordServicePage slug="remocao-de-virus-curitiba" />,
});
