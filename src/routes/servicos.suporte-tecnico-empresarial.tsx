import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/servicos/suporte-tecnico-empresarial")({
  head: () => enterpriseGuideHead("suporte-tecnico-empresarial"),
  component: () => <GuiaEmpresarial slug="suporte-tecnico-empresarial" />,
});
