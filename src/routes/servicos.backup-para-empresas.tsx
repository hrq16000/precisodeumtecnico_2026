import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/servicos/backup-para-empresas")({
  head: () => enterpriseGuideHead("backup-para-empresas"),
  component: () => <GuiaEmpresarial slug="backup-para-empresas" />,
});
