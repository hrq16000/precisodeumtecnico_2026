import { createFileRoute } from "@tanstack/react-router";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/upgrade-memoria-ram-curitiba")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ keywordServiceHead }) => keywordServiceHead("upgrade-memoria-ram-curitiba")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <KeywordServicePage slug="upgrade-memoria-ram-curitiba" />,
});
