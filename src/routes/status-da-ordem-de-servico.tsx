import { createFileRoute } from "@tanstack/react-router";
import StatusOrdemServico from "@/pages/StatusOrdemServico";
import { buildSocialImageMeta } from "@/lib/seo/ogImage";

const CANONICAL = "https://precisodeumtecnico.com/status-os";
const TITLE = "Status da Ordem de Serviço | Preciso de Um Técnico";
const DESCRIPTION = "Acompanhe etapas, prazos e observações da sua Ordem de Serviço com privacidade.";

export const Route = createFileRoute("/status-da-ordem-de-servico")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL },
      ...buildSocialImageMeta("/status-os", TITLE),
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
  }),
  component: StatusOrdemServico,
});
