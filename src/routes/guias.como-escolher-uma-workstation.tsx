import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/guias/como-escolher-uma-workstation")({
  head: () => enterpriseGuideHead("como-escolher-uma-workstation"),
  component: () => <GuiaEmpresarial slug="como-escolher-uma-workstation" />,
});
