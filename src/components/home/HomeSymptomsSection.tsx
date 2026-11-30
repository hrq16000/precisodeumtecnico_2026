/**
 * Rodada 3P — bloco "por sintoma" da home.
 *
 * Diferencia visualmente sintoma ("o que está acontecendo") de serviço
 * ("como podemos atender"). Usa exclusivamente rotas já existentes e
 * canônicas — nenhuma URL nova é criada aqui.
 */
import { useEffect, useRef } from "react";
import { Link, useLocation } from "@/lib/router-compat";
import { ArrowRight, Activity } from "lucide-react";
import { trackCtaClick } from "@/lib/analytics";
import { isTriageEnabled, openTriage } from "@/lib/triageFlag";

interface SymptomEntry {
  label: string;
  hint: string;
  to: string;
  equipment: string;
  symptom?: string;
}

export const HOME_SYMPTOMS: SymptomEntry[] = [
  {
    label: "Computador lento ou travando",
    hint: "Disco no limite, pouca memória ou sistema sobrecarregado",
    to: "/upgrade-ssd-curitiba",
    equipment: "pc_notebook",
    symptom: "virus_slow",
  },
  {
    label: "Notebook não liga ou desliga sozinho",
    hint: "Carregador, bateria, superaquecimento ou placa",
    to: "/conserto-de-notebook-curitiba",
    equipment: "pc_notebook",
  },
  {
    label: "Vírus ou programas indesejados",
    hint: "Anúncios, extensões estranhas e lentidão repentina",
    to: "/remocao-de-virus-curitiba",
    equipment: "pc_notebook",
    symptom: "virus_slow",
  },
  {
    label: "Sistema instável após atualização",
    hint: "Erros na inicialização e travamentos frequentes",
    to: "/formatacao-de-computador-curitiba",
    equipment: "pc_notebook",
    symptom: "windows_system",
  },
  {
    label: "Internet ou Wi-Fi instável",
    hint: "Sinal fraco, quedas e áreas sem cobertura",
    to: "/servicos/configuracao-wifi-curitiba",
    equipment: "pc_notebook",
    symptom: "install_config",
  },
  {
    label: "Trava com muitos programas abertos",
    hint: "Memória insuficiente para a rotina de uso",
    to: "/upgrade-memoria-ram-curitiba",
    equipment: "pc_notebook",
  },
];

export function HomeSymptomsSection() {
  const location = useLocation();
  const pendingContextRequest = useRef(0);

  useEffect(() => {
    return () => {
      pendingContextRequest.current += 1;
    };
  }, [location.pathname]);

  return (
    <section
      className="section-padding"
      aria-labelledby="home-sintomas"
      data-home-symptoms
    >
      <div className="container-custom max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-2">
          Comece pelo que está acontecendo
        </p>
        <h2
          id="home-sintomas"
          className="font-display text-2xl md:text-3xl font-bold mb-6"
        >
          Qual problema você está enfrentando?
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_SYMPTOMS.map((s) => (
            <li key={s.to}>
              <Link
                to={s.to}
                onClick={async (event) => {
                  if (
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    !isTriageEnabled()
                  ) {
                    return;
                  }

                  trackCtaClick({
                    surface: "quick_form",
                    cta_id: "home_symptom_triage",
                    label: s.label,
                    destination: s.to,
                  });

                  // O atributo só existe depois que o listener público
                  // triage:open foi registrado. Sem ele, mantém o href canônico.
                  if (document.body?.dataset.triageReady !== "true") {
                    return;
                  }

                  event.preventDefault();

                  const requestId = ++pendingContextRequest.current;
                  const originPathname = window.location.pathname;
                  const isCurrentRequest = () =>
                    pendingContextRequest.current === requestId &&
                    window.location.pathname === originPathname;

                  // Resolve e valida o contexto sem mudar a rota de origem.
                  // UTMs e localidade explícita são preservadas; aliases de
                  // serviço antigos não podem sobrepor a seleção deste card.
                  const params = new URLSearchParams(window.location.search);
                  params.set("equipamento", s.equipment);
                  params.delete("equipment");
                  params.delete("categoria");
                  params.delete("servico");
                  params.delete("service");
                  if (s.symptom) {
                    params.set("sintoma", s.symptom);
                    params.delete("symptom");
                  } else {
                    params.delete("sintoma");
                    params.delete("symptom");
                  }
                  if (!params.get("utm_source")) {
                    params.set("utm_source", "home-symptoms");
                  }

                  try {
                    const {
                      applyContextToDraft,
                      resolveDeepLinkContext,
                      saveDeepLinkContext,
                    } = await import("@/lib/triage/deepLinkContext");
                    if (!isCurrentRequest()) return;

                    const context = resolveDeepLinkContext({
                      params,
                      pathname: originPathname,
                    });
                    if (!isCurrentRequest()) return;

                    saveDeepLinkContext(context);
                    applyContextToDraft(context);
                    if (!isCurrentRequest()) return;

                    if (document.body?.dataset.triageReady !== "true") {
                      window.location.assign(s.to);
                      return;
                    }
                    openTriage({
                      source: "home-symptoms",
                      category: context.equipment,
                      symptomSlug: context.symptom,
                      city: context.city,
                      neighborhood: context.neighborhood,
                    });
                  } catch {
                    // Se o módulo falhar, só redireciona se o clique ainda for atual.
                    if (isCurrentRequest()) window.location.assign(s.to);
                  }
                }}
                data-cinema-symptom-card
                className="group flex h-full min-h-11 items-start gap-3 rounded-2xl border-l-4 border-l-primary border border-border bg-card p-4 sm:p-5 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span
                  data-cinema-symptom-icon
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
                >
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-card-foreground group-hover:text-primary">
                    {s.label}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {s.hint}
                  </span>
                </span>
                <ArrowRight
                  data-cinema-symptom-arrow
                  className="ml-auto mt-1 h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
