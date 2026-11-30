import { createFileRoute } from "@tanstack/react-router";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/guias/como-escolher-uma-workstation")({
  // Await the route-local SEO catalog before rendering the native SSR head.
  loader: () => import("@/lib/seo/catalogRouteHead").then(({ enterpriseGuideHead }) => enterpriseGuideHead("como-escolher-uma-workstation")),
  head: ({ loaderData }) => loaderData ?? {},
  component: () => <GuiaEmpresarial slug="como-escolher-uma-workstation" />,
});
