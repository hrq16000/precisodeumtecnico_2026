import { createFileRoute } from "@tanstack/react-router";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/seguranca-dos-dados")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ enterpriseGuideHead }) => enterpriseGuideHead("seguranca-dos-dados")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <GuiaEmpresarial slug="seguranca-dos-dados" />,
});
