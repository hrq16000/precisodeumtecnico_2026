import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "@/lib/router-compat";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { TriageErrorBoundary } from "@/components/triage/v2/TriageErrorBoundary";

const TriageWizardV2 = lazy(() =>
  import("@/components/triage/v2/TriageWizardV2").then((module) => ({
    default: module.TriageWizardV2,
  })),
);
import { isTriageEnabled } from "@/lib/triageFlag";
import type { WaAuditPayload } from "@/lib/waAudit";
import { resolveDirectWaAudit, sanitizeWaAuditHref } from "@/lib/waAuditPrivacy";
import { pushLocalAnalyticsEvent } from "@/lib/localAnalytics";
import { persistTriageEvent, flushTriageEventBuffer } from "@/lib/triageEventBuffer";
import { normalizeTriageOpenDetail, type TriageOpenDetail } from "@/lib/triage/openDetail";



function writeWaAudit(payload: WaAuditPayload): void {
  void import("@/lib/waAudit")
    .then(({ logWaEvent }) => logWaEvent(payload))
    .catch(() => {
      /* auditoria não pode interromper a navegação */
    });
}

/**
 * Global TriageWizard launcher.
 *
 * IMPORTANTE: cada abertura força REMOUNT do <TriageWizard> via `key={openCount}`
 * — evita estado React obsoleto; o rascunho válido e o contexto factual
 * são reaproveitados pelo motor V2 sem sobrescrever respostas do visitante.
 *
 * No mobile o Dialog vira full-screen (100dvh) para foco total e sem overflow.
 */
export function GlobalTriageLauncher() {
  const [open, setOpen] = useState(false);
  // Uma abertura por sessão do modal, inclusive eventos CustomEvent
  // consecutivos antes do próximo render. Fechar libera a próxima abertura.
  const openRef = useRef(false);
  const openVersion = useRef(0);
  const changeOpen = useCallback((next: boolean) => {
    if (openRef.current !== next) openVersion.current += 1;
    openRef.current = next;
    setOpen(next);
  }, []);
  const [openCount, setOpenCount] = useState(0);
  const [detail, setDetail] = useState<TriageOpenDetail>({});
  const [hashLoadFailed, setHashLoadFailed] = useState(false);
  const location = useLocation();
  const enabled = isTriageEnabled();

  const openFresh = useCallback((
    input: TriageOpenDetail,
    href?: string,
    kind: "whatsapp" | "tel" = "whatsapp",
    surfaceOverride?: string,
  ) => {
    if (openRef.current) return;
    changeOpen(true);
    const d = normalizeTriageOpenDetail(input);
    setDetail(d);
    setHashLoadFailed(false);
    setOpenCount((n) => n + 1); // força remount → estado zerado
    writeWaAudit({ source: d?.source, href: href ?? null, kind, category: d?.category ?? null, bypass: false });
    pushLocalAnalyticsEvent({
      event: "triage_open",
      source: d?.source,
      surface: surfaceOverride ?? (kind === "tel" ? "cta_tel" : "cta_whatsapp"),
      page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
      service: d?.category,
      city: d?.city,
      neighborhood: d?.neighborhood,
    });
  }, [changeOpen]);



  useEffect(() => {
    if (!enabled) return;
    const onOpen = (e: Event) => {
      const ce = e as CustomEvent<TriageOpenDetail & { auditDestination?: string | null; kind?: "whatsapp" | "tel" }>;
      openFresh(ce.detail ?? {}, ce.detail?.auditDestination ?? undefined, ce.detail?.kind === "tel" ? "tel" : "whatsapp");
    };
    window.addEventListener("triage:open", onOpen);
    return () => window.removeEventListener("triage:open", onOpen);
  }, [enabled, openFresh]);


  // A auditoria continua ativa mesmo com o kill-switch da triagem.
  // O modo direto não impede a navegação e não abre o wizard.
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const rawTarget = e.target as HTMLElement | null;
      const anchor = rawTarget?.closest?.("a") as HTMLAnchorElement | null;
      // Fallback: qualquer elemento marcado com data-triage-source dispara o
      // wizard mesmo sem ser um <a href="wa.me/...">. Corrige CTAs de portal
      // (botões/spans) que antes não eram capturados pelo interceptor.
      const triageTrigger = rawTarget?.closest?.("[data-triage-source]") as HTMLElement | null;
      // Um link direto ou isento deve gerar exatamente um registro de auditoria.
      if (!enabled || anchor?.dataset.waKeep) {
        const direct = resolveDirectWaAudit(anchor, enabled);
        if (direct) writeWaAudit(direct);
        return;
      }
      const href = anchor?.getAttribute("href") || "";
      const isWhats = href.includes("wa.me") || href.includes("api.whatsapp.com") || href.startsWith("whatsapp:");
      const isTel = href.startsWith("tel:");

      if (!anchor && !triageTrigger) return;
      if (anchor && !isWhats && !isTel && !triageTrigger) return;

      const el = (anchor ?? triageTrigger)!;
      const source = el.dataset.waSource || el.dataset.triageSource || "cta-intercept";
      const category = el.dataset.triageCategory || undefined;
      const symptomSlug = el.dataset.triageSymptom || el.dataset.symptomSlug || undefined;
      const city = el.dataset.triageCity || el.dataset.city || undefined;
      const neighborhood = el.dataset.triageNeighborhood || el.dataset.neighborhood || undefined;
      const cityLabel = el.dataset.triageCityLabel || undefined;
      const neighborhoodLabel = el.dataset.triageNeighborhoodLabel || undefined;
      const kind: "whatsapp" | "tel" = isTel ? "tel" : "whatsapp";

      // Telemetria: registra CADA clique interceptado antes de qualquer
      // early-return por dedupe — facilita diagnosticar botões "sem efeito".
      pushLocalAnalyticsEvent({
        event: "triage_cta_intercept",
        source,
        surface: kind === "tel" ? "cta_tel" : "cta_whatsapp",
        page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
        city,
        neighborhood,
      });
      // Persistência em localStorage — útil quando o usuário navega/sai
      // antes do flush em memória.
      persistTriageEvent({
        event: "triage_cta_intercept",
        source,
        surface: kind === "tel" ? "cta_tel" : "cta_whatsapp",
        page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
      });

      e.preventDefault();
      e.stopPropagation();
      if (openRef.current) {
        pushLocalAnalyticsEvent({
          event: "triage_cta_dedupe_skip",
          source,
          page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
        });
        return;
      }
      // Abertura direta: não depende do listener global para abrir o wizard.
      // Mantém o evento público para observabilidade/integrações legadas; como
      // openFresh já marcou openRef, o listener não abre uma segunda instância.
      const openingDetail = { source, category, symptomSlug, city, neighborhood, cityLabel, neighborhoodLabel };
      const auditDestination = sanitizeWaAuditHref(href);
      openFresh(openingDetail, auditDestination ?? undefined, kind);
      window.dispatchEvent(new CustomEvent("triage:open", {
        detail: { ...openingDetail, kind, auditDestination },
      }));
    };
    document.addEventListener("click", handler, true);
    document.body.setAttribute("data-wa-audit-ready", "true");
    if (enabled) document.body.setAttribute("data-triage-ready", "true");
    return () => {
      document.removeEventListener("click", handler, true);
      document.body.removeAttribute("data-wa-audit-ready");
      document.body.removeAttribute("data-triage-ready");
    };
  }, [enabled, openFresh]);

  // Fecha o modal apenas quando a URL realmente muda.
  // O router pode concluir a hidratação da localização depois dos efeitos
  // iniciais; comparar com window.location evita fechar uma abertura válida
  // por uma atualização tardia do pathname durante o primeiro mount.
  const lastWindowPathname = useRef(
    typeof window !== "undefined" ? window.location.pathname : location.pathname,
  );
  useEffect(() => {
    const currentPathname = typeof window !== "undefined"
      ? window.location.pathname
      : location.pathname;
    if (lastWindowPathname.current !== currentPathname) {
      lastWindowPathname.current = currentPathname;
      changeOpen(false);
    }
  }, [location.pathname, changeOpen]);

  // Deep-link de agendamento: qualquer URL com #agendamento / #triagem /
  // #triage abre a triagem direto (usado nos links de agendamento do Google
  // Business Profile e em campanhas). O hash é limpo após abrir para que o
  // botão "voltar" não reabra o modal em loop.
  //
  // Rodada 4J: o contexto (equipamento/sintoma/cidade/bairro) é resolvido a
  // partir da querystring E da rota do cluster, pré-selecionado no rascunho
  // do wizard e persistido em sessionStorage — assim um reload restaura o
  // MESMO contexto, sem nunca inventar cidade/bairro.
  useEffect(() => {
    if (!enabled) return;
    const HASHES = ["#agendamento", "#triagem", "#triage"];
    let active = true;
    let request = 0;
    const onHashChange = () => {
      const id = ++request;
      if (!HASHES.includes(window.location.hash.toLowerCase()) || openRef.current) return;
      const href = window.location.href;
      const version = openVersion.current;
      // A página comum não precisa do catálogo de perguntas nem do motor.
      // Descartar imports que terminem após navegar, fechar ou abrir outro CTA.
      const isCurrent = () => active && request === id && window.location.href === href
        && openVersion.current === version && !openRef.current;
      void import("@/lib/triage/deepLinkContext")
        .then(({ resolveDeepLinkContext, readDeepLinkContext, saveDeepLinkContext, applyContextToDraft }) => {
          if (!isCurrent()) return;
          const context = resolveDeepLinkContext({
            params: new URLSearchParams(window.location.search),
            pathname: window.location.pathname,
            fallback: readDeepLinkContext() ?? undefined,
          });
          saveDeepLinkContext(context);
          applyContextToDraft(context);
          openFresh(
            {
              source: context.source,
              category: context.equipment,
              symptomSlug: context.symptom,
              city: context.city,
              neighborhood: context.neighborhood,
            },
            undefined,
            "whatsapp",
            "deeplink_hash",
          );
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        })
        .catch(() => {
          if (!isCurrent()) return;
          // Preservar URL/contexto para retry, sem simular abertura bem-sucedida.
          setHashLoadFailed(true);
          changeOpen(true);
        });
    };
    const id = window.setTimeout(onHashChange, 0);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      active = false;
      window.clearTimeout(id);
      window.removeEventListener("hashchange", onHashChange);
    };

  }, [enabled, location.pathname, location.hash, openFresh]);



  // Ao fechar o wizard, drena o buffer persistente — expõe eventos
  // acumulados (BACK / auto-advance / intercept) em
  // window.__PDT_TRIAGE_BUFFER_FLUSHED__ para diagnóstico.
  useEffect(() => {
    if (open) return;
    flushTriageEventBuffer();
  }, [open]);


  // Marca <body> quando o modal está aberto — usado por CSS para esconder
  // botões flutuantes de WhatsApp e bloquear interação com o rodapé.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (open) document.body.setAttribute("data-triage-open", "true");
    else document.body.removeAttribute("data-triage-open");
    return () => document.body.removeAttribute("data-triage-open");
  }, [open]);

  if (!enabled) return null;

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        className="
          p-0 gap-0 border-0 bg-transparent shadow-none
          w-screen max-w-full h-[100dvh] rounded-none
          translate-x-0 translate-y-0 left-0 top-0
          sm:left-[50%] sm:top-[50%] sm:translate-x-[-50%] sm:translate-y-[-50%]
          sm:w-full sm:max-w-[640px] sm:h-auto sm:rounded-lg
          overflow-hidden
          [&>button.absolute]:hidden
        "
      >
        <VisuallyHidden>
          <DialogTitle>Triagem técnica</DialogTitle>
          <DialogDescription>
            Assistente guiado para triagem obrigatória do seu equipamento em 7 etapas.
          </DialogDescription>
        </VisuallyHidden>
        {open && hashLoadFailed && (
          <div role="alert" className="space-y-4 rounded-lg bg-background p-6 text-center">
            <p>Não foi possível carregar a triagem. Seu link foi preservado.</p>
            <button type="button" className="underline" onClick={() => window.location.reload()}>Tentar novamente</button>
            <button type="button" className="ml-4 underline" onClick={() => changeOpen(false)}>Fechar</button>
          </div>
        )}
        {open && !hashLoadFailed && (
          <TriageErrorBoundary onReset={() => { changeOpen(false); setTimeout(() => setOpenCount((n) => n + 1), 50); setTimeout(() => changeOpen(true), 100); }}>
            <Suspense fallback={<div role="status" className="p-6 text-center text-sm text-muted-foreground">Carregando triagem técnica…</div>}>
              <TriageWizardV2
                key={openCount}
                source={detail.source || "global-launcher"}
                openingDetail={detail}
                onClose={() => changeOpen(false)}
              />
            </Suspense>
          </TriageErrorBoundary>
        )}
      </DialogContent>
    </Dialog>
  );
}
