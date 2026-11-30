import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/seguranca-dos-dados")({
  head: () => enterpriseGuideHead("seguranca-dos-dados"),
  component: () => <GuiaEmpresarial slug="seguranca-dos-dados" />,
});
