import { createFileRoute } from "@tanstack/react-router";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/formatacao-de-computador-curitiba")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ keywordServiceHead }) => keywordServiceHead("formatacao-de-computador-curitiba")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <KeywordServicePage slug="formatacao-de-computador-curitiba" />,
});
