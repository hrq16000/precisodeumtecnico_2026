import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/servicos/redes-e-wifi")({
  head: () => enterpriseGuideHead("redes-e-wifi"),
  component: () => <GuiaEmpresarial slug="redes-e-wifi" />,
});
