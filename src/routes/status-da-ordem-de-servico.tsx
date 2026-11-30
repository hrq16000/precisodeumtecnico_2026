import { createFileRoute } from "@tanstack/react-router";
import StatusOrdemServico from "@/pages/StatusOrdemServico";
import { staticRouteHead, STATUS_OS_SEO } from "@/lib/seo/routeSeo";

export const Route = createFileRoute("/status-da-ordem-de-servico")({
  head: () => staticRouteHead(STATUS_OS_SEO),
  component: StatusOrdemServico,
});
