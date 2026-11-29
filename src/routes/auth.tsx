import { createFileRoute } from "@tanstack/react-router";
import Auth from "@/pages/Auth";
import { oauthReturnPath } from "@/lib/oauth-return-path";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    next: oauthReturnPath(search["next"]),
  }),
  head: () => ({ meta: [
    { title: "Entrar na conta | Preciso de um técnico" },
    { name: "description", content: "Entre na sua conta para acessar o painel ou autorizar uma integração do Preciso de um técnico." },
    { property: "og:title", content: "Entrar na conta | Preciso de um técnico" },
    { property: "og:description", content: "Acesso seguro à conta e às integrações do Preciso de um técnico." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: Auth,
});
