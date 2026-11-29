import { createFileRoute } from "@tanstack/react-router";
import StatusOrdemServico from "@/pages/StatusOrdemServico";

export const Route = createFileRoute("/status-os")({
  head: () => ({
    meta: [
      { title: "Status da Ordem de Serviço | Preciso de Um Técnico" },
      { name: "description", content: "Consulte o status oficial pelo protocolo ou celular e acesse o comprovante da abertura salvo neste navegador." },
      { property: "og:title", content: "Status da Ordem de Serviço | Preciso de Um Técnico" },
      { property: "og:description", content: "Acompanhe etapas, prazos e observações da sua Ordem de Serviço com privacidade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StatusOrdemServico,
});
