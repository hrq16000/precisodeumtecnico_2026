import { createFileRoute } from "@tanstack/react-router";
import KeywordServicePage from "@/pages/KeywordServicePage";

export const Route = createFileRoute("/suporte-tecnico-remoto")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ keywordServiceHead }) => keywordServiceHead("suporte-tecnico-remoto")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <KeywordServicePage slug="suporte-tecnico-remoto" />,
});
