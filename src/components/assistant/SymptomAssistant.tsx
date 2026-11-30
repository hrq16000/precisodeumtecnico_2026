import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Loader2, Sparkles, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { analyzeSymptoms } from "@/lib/symptomAssistant.functions";
import { CATEGORY_LABEL, priceNoteForRoute } from "@/lib/symptomAssistant";
import { openTriage } from "@/lib/triageFlag";

const ROUTE_LABEL = { visita: "Visita técnica", coleta: "Coleta para laboratório", remoto: "Atendimento remoto" } as const;

export function SymptomAssistant() {
  const [text, setText] = useState("");
  const analyze = useServerFn(analyzeSymptoms);
  const m = useMutation({ mutationFn: (description: string) => analyze({ data: { description } }) });
  const tooShort = text.trim().length < 10;
  const outcome = m.data;
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => { if (active) setSignedIn(!!data.session); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setSignedIn(!!session));
    return () => { active = false; sub.subscription.unsubscribe(); };
  }, []);

  if (signedIn === false) {
    const next = typeof window !== "undefined" ? window.location.pathname : "/";
    return (
      <Card className="p-5 md:p-6 text-center" data-testid="symptom-assistant-locked">
        <Sparkles className="mx-auto mb-3 h-8 w-8 text-primary" aria-hidden="true" />
        <h3 className="font-bold text-foreground">Entre para usar o assistente de sintomas</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          A análise automática fica disponível para quem entra com Google ou e-mail. Sem entrar, você pode pedir atendimento normalmente.
        </p>
        <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
          <Button asChild><a href={`/auth?next=${encodeURIComponent(next)}`}>Entrar ou criar conta</a></Button>
          <Button variant="outline" type="button" onClick={() => openTriage()}>Pedir atendimento sem entrar</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-5 md:p-6" data-testid="symptom-assistant">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!tooShort && !m.isPending) m.mutate(text.trim());
        }}
      >
        <label htmlFor="sa-desc" className="font-semibold text-foreground block mb-2">
          Descreva o problema do seu equipamento
        </label>
        <Textarea
          id="sa-desc"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="Ex.: Meu notebook Dell desliga sozinho quando abro jogos e esquenta muito embaixo."
        />
        <p className="text-xs text-muted-foreground mt-2">
          Não escreva nome, telefone, endereço ou senhas. {text.length}/1000
        </p>
        <Button type="submit" className="mt-3 w-full sm:w-auto" disabled={tooShort || m.isPending}>
          {m.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
          {m.isPending ? "Analisando…" : "Analisar sintomas"}
        </Button>
      </form>

      <div aria-live="polite" className="mt-5">
        {m.isError && <p className="text-sm text-destructive">Não foi possível analisar agora. Tente novamente.</p>}
        {outcome && !outcome.ok && <p className="text-sm text-destructive">{outcome.error}</p>}
        {outcome?.ok && (
          <div className="space-y-4" data-testid="symptom-assistant-result">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{CATEGORY_LABEL[outcome.result.category]}</Badge>
              <Badge>{ROUTE_LABEL[outcome.result.route]}</Badge>
            </div>
            <div>
              <h3 className="font-bold text-foreground">Serviço recomendado: {outcome.result.service}</h3>
              <p className="text-muted-foreground mt-1">{outcome.result.summary}</p>
              <p className="text-sm text-foreground mt-2">{priceNoteForRoute(outcome.result.route)}</p>
            </div>
            {outcome.result.safety_warning && (
              <p className="flex gap-2 text-sm rounded-md border border-destructive/40 bg-destructive/10 p-3 text-foreground">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-destructive" />
                {outcome.result.safety_warning}
              </p>
            )}
            <div>
              <h4 className="font-semibold text-foreground mb-2">Antes do atendimento</h4>
              <ul className="space-y-1">
                {outcome.result.preparations.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-foreground"><strong>Próximo passo:</strong> {outcome.result.next_step}</p>
            <Button
              type="button"
              className="w-full sm:w-auto"
              onClick={() => openTriage({ source: "assistente-ia", category: outcome.result.equipment })}
            >
              Solicitar Atendimento
            </Button>
            <p className="text-xs text-muted-foreground">
              Recomendação automática e preliminar. O diagnóstico final é feito pelo técnico.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
