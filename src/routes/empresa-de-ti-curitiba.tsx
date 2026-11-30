import { createFileRoute } from "@tanstack/react-router";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/empresa-de-ti-curitiba")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ enterpriseGuideHead }) => enterpriseGuideHead("empresa-de-ti-curitiba")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <GuiaEmpresarial slug="empresa-de-ti-curitiba" />,
});
