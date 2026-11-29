import { createFileRoute } from "@tanstack/react-router";
import StatusOrdemServico from "@/pages/StatusOrdemServico";
import { buildSocialImageMeta } from "@/lib/seo/ogImage";

export const Route = createFileRoute("/status-da-ordem-de-servico")({
  head: () => ({
    meta: buildSocialImageMeta("/status-os", "Status da Ordem de Serviço | Preciso de Um Técnico"),
  }),
  component: StatusOrdemServico,
});
