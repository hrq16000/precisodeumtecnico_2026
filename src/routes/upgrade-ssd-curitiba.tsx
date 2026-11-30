import { createFileRoute } from "@tanstack/react-router";
import { keywordServiceHead } from "@/lib/seo/catalogRouteHead";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/upgrade-ssd-curitiba")({
  head: () => keywordServiceHead("upgrade-ssd-curitiba"),
  component: () => <KeywordServicePage slug="upgrade-ssd-curitiba" />,
});
