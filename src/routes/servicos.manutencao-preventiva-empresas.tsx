import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/servicos/manutencao-preventiva-empresas")({
  head: () => enterpriseGuideHead("manutencao-preventiva-empresas"),
  component: () => <GuiaEmpresarial slug="manutencao-preventiva-empresas" />,
});
