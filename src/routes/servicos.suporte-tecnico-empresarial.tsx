import { createFileRoute } from "@tanstack/react-router";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/servicos/suporte-tecnico-empresarial")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ enterpriseGuideHead }) => enterpriseGuideHead("suporte-tecnico-empresarial")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <GuiaEmpresarial slug="suporte-tecnico-empresarial" />,
});
