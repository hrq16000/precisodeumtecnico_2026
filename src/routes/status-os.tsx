import { createFileRoute } from "@tanstack/react-router";
import StatusOrdemServico from "@/pages/StatusOrdemServico";
import { buildSocialImageMeta } from "@/lib/seo/ogImage";

export const Route = createFileRoute("/status-os")({
  head: () => ({
    meta: [
      { title: "Status da Ordem de Serviço | Preciso de Um Técnico" },
      { name: "description", content: "Consulte o status oficial pelo protocolo e acesse o comprovante da abertura salvo neste navegador." },
      { property: "og:title", content: "Status da Ordem de Serviço | Preciso de Um Técnico" },
      { property: "og:description", content: "Acompanhe etapas, prazos e observações da sua Ordem de Serviço com privacidade." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://precisodeumtecnico.com/status-os" },
      ...buildSocialImageMeta("/status-os", "Status da Ordem de Serviço | Preciso de Um Técnico"),
    ],
  }),
  links: [{ rel: "canonical", href: "https://precisodeumtecnico.com/status-os" }],
  component: StatusOrdemServico,
});
