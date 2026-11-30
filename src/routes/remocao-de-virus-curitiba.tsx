import { createFileRoute } from "@tanstack/react-router";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/remocao-de-virus-curitiba")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ keywordServiceHead }) => keywordServiceHead("remocao-de-virus-curitiba")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <KeywordServicePage slug="remocao-de-virus-curitiba" />,
});
