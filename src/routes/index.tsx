import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { buildSocialImageMeta } from "@/lib/seo/ogImage";

const HOME_TITLE = "Preciso de Um Técnico | Assistência Técnica Curitiba 24h";
const HOME_DESCRIPTION = "Técnico em Curitiba e região no mesmo dia: informática, notebooks, CFTV, elétrica e ar-condicionado. Orçamento antes do reparo. Visita de inspeção de até 20 minutos.";
const HOME_CANONICAL = "https://precisodeumtecnico.com";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: HOME_CANONICAL },
      ...buildSocialImageMeta("/", "Preciso de Um Técnico — Assistência Técnica em Curitiba"),
    ],
    links: [{ rel: "canonical", href: HOME_CANONICAL }],
  }),
  component: Index,
});
