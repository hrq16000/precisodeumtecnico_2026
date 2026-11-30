import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/empresa-de-ti-curitiba")({
  head: () => enterpriseGuideHead("empresa-de-ti-curitiba"),
  component: () => <GuiaEmpresarial slug="empresa-de-ti-curitiba" />,
});
