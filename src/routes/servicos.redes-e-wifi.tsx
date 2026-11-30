import { createFileRoute } from "@tanstack/react-router";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/servicos/redes-e-wifi")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ enterpriseGuideHead }) => enterpriseGuideHead("redes-e-wifi")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <GuiaEmpresarial slug="redes-e-wifi" />,
});
