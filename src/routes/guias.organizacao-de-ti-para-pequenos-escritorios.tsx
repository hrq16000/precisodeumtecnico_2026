import { createFileRoute } from "@tanstack/react-router";
import { enterpriseGuideHead } from "@/lib/seo/catalogRouteHead";
import GuiaEmpresarial from "@/pages/GuiaEmpresarial";

export const Route = createFileRoute("/guias/organizacao-de-ti-para-pequenos-escritorios")({
  head: () => enterpriseGuideHead("organizacao-de-ti-para-pequenos-escritorios"),
  component: () => <GuiaEmpresarial slug="organizacao-de-ti-para-pequenos-escritorios" />,
});
