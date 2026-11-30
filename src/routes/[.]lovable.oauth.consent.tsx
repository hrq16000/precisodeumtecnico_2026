import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>) => ({
    authorization_id: typeof search["authorization_id"] === "string" ? search["authorization_id"] : "",
  }),
  head: () => ({ meta: [
    { title: "Autorizar integração | Preciso de um técnico" },
    { name: "description", content: "Revise e autorize uma integração com sua conta do Preciso de um técnico." },
    { property: "og:title", content: "Autorizar integração | Preciso de um técnico" },
    { property: "og:description", content: "Decida quais aplicativos podem usar as ferramentas da sua conta." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("invalid_authorization");
    const { supabase } = await import("@/integrations/supabase/client");
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (!data.session) throw redirect({ to: "/auth", search: {
      next: location.pathname + location.searchStr + (location.hash ? `#${location.hash}` : ""),
    } });
  },
  loader: async ({ location }) => {
    const id = new URLSearchParams(location.searchStr).get("authorization_id");
    if (!id) throw new Error("invalid_authorization");
    const { supabase } = await import("@/integrations/supabase/client");
    const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(id);
    if (error) throw error;
    if (!data) throw new Error("invalid_authorization");
    if ("redirect_url" in data) throw redirect({ href: data.redirect_url });
    if (!data.client) throw new Error("invalid_authorization");
    const { data: sessionData } = await supabase.auth.getSession();
    return { details: data, account: sessionData.session?.user.email ?? "" };
  },
  pendingComponent: () => <main className="mx-auto max-w-lg px-6 py-16" role="status">Carregando solicitação de conexão…</main>,
  errorComponent: () => <main className="mx-auto max-w-lg space-y-4 px-6 py-16">
    <h1 className="text-2xl font-bold">Não foi possível carregar a conexão</h1>
    <p role="alert">A solicitação está inválida, expirou ou o serviço está indisponível. Inicie a conexão novamente no aplicativo de origem.</p>
  </main>,
  component: Consent,
});

function Consent() {
  const { details, account } = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clientName = details.client?.name ?? "o aplicativo";
  const scopes = (details.scope ?? "").split(/\s+/).filter(Boolean);

  async function decide(approve: boolean) {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const result = approve
        ? await supabase.auth.oauth.approveAuthorization(authorization_id)
        : await supabase.auth.oauth.denyAuthorization(authorization_id);
      if (result.error) throw result.error;
      const target = result.data?.redirect_url;
      if (!target) throw new Error("missing_redirect");
      window.location.assign(target);
    } catch {
      setError(approve ? "Não foi possível aprovar a conexão. Tente novamente." : "Não foi possível cancelar a conexão. Tente novamente.");
      setBusy(false);
    }
  }

  return <main className="mx-auto max-w-lg space-y-6 px-6 py-16">
    <h1 className="text-2xl font-bold">Conectar {clientName} ao Preciso de um técnico</h1>
    <p className="text-muted-foreground">Conta: {account}</p>
    <p>Isso permite que {clientName} use este aplicativo como você.</p>
    <p className="break-all text-sm text-muted-foreground">Destino: {details.redirect_uri}</p>
    {scopes.length > 0 && <ul className="list-disc space-y-2 pl-5">{scopes.map(scope => <li key={scope}>{
      scope === "openid" ? "Confirmar sua identidade" : scope === "email" ? "Compartilhar seu endereço de e-mail" : scope === "profile" ? "Compartilhar seu perfil básico" : `Permissão adicional solicitada: ${scope}`
    }</li>)}</ul>}
    <p>Consultar serviços, preços oficiais, cobertura e perguntas frequentes. Esta integração não cria nem altera atendimentos.</p>
    <p className="text-sm text-muted-foreground">As permissões da sua conta continuam valendo. A conexão não concede acesso administrativo.</p>
    {error && <p role="alert" className="text-destructive">{error}</p>}
    <div className="flex flex-wrap gap-3">
      <Button disabled={busy} onClick={() => void decide(true)}>{busy ? "Aguarde…" : "Aprovar conexão"}</Button>
      <Button variant="outline" disabled={busy} onClick={() => void decide(false)}>Cancelar conexão</Button>
    </div>
  </main>;
}