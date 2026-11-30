import { createFileRoute } from "@tanstack/react-router";
import ServicoCuritibaContratacao from "@/pages/ServicoCuritibaContratacao";

export const Route = createFileRoute("/servicos/$servico/curitiba")({
  loader: ({ params }) => import("@/lib/seo/cityServiceFaqHead").then(({ curitibaServiceFaqHead }) => curitibaServiceFaqHead(params.servico)),
  head: ({ loaderData }) => loaderData ?? {},
  component: ServicoCuritibaContratacao,
});
