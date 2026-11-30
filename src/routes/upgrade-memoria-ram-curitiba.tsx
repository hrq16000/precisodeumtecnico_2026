import { createFileRoute } from "@tanstack/react-router";
import { keywordServiceHead } from "@/lib/seo/catalogRouteHead";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/upgrade-memoria-ram-curitiba")({
  head: () => keywordServiceHead("upgrade-memoria-ram-curitiba"),
  component: () => <KeywordServicePage slug="upgrade-memoria-ram-curitiba" />,
});
