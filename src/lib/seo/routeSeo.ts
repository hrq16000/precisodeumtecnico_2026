import { OG_ORIGIN, resolveOgImage } from "./ogImage";

// Estas duas rotas têm metadados públicos estáticos. Uma única definição
// alimenta head() do TanStack (SSR) e o schema da página (Helmet).
export const STATUS_OS_SEO = {
  title: "Status da Ordem de Serviço | Consulta pelo número da OS",
  description:
    "Consulte o andamento do seu atendimento técnico pelo número da Ordem de Serviço: etapa atual, barra de progresso, prazo estimado e observações. Sem cadastro.",
  canonical: `${OG_ORIGIN}/status-os`,
};

export const SYMPTOM_ASSISTANT_SEO = {
  title: "Assistente de sintomas | Descubra o serviço técnico certo",
  description:
    "Descreva o problema do seu computador, TV ou celular e receba a categoria provável, o serviço recomendado e o que preparar antes do atendimento.",
  canonical: `${OG_ORIGIN}/assistente-de-sintomas`,
};

type StaticRouteSeo = { title: string; description: string; canonical: string };

/** Metadados públicos não dependem da hidratação nem do estado do cliente. */
export function staticRouteHead({ title, description, canonical }: StaticRouteSeo) {
  const image = resolveOgImage(canonical);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: title },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}
