import { createFileRoute } from "@tanstack/react-router";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/conserto-de-notebook-curitiba")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ keywordServiceHead }) => keywordServiceHead("conserto-de-notebook-curitiba")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <KeywordServicePage slug="conserto-de-notebook-curitiba" />,
});
