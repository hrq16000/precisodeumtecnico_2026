import { createFileRoute } from "@tanstack/react-router";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/assistencia-tecnica-empresas-curitiba")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ keywordServiceHead }) => keywordServiceHead("assistencia-tecnica-empresas-curitiba")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <KeywordServicePage slug="assistencia-tecnica-empresas-curitiba" />,
});
