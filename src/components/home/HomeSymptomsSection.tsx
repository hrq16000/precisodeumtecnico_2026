/**
 * Rodada 3P — bloco "por sintoma" da home.
 *
 * Diferencia visualmente sintoma ("o que está acontecendo") de serviço
 * ("como podemos atender"). Usa exclusivamente rotas já existentes e
 * canônicas — nenhuma URL nova é criada aqui.
 */
import { Link, useLocation, useNavigate } from "@/lib/router-compat";
import { ArrowRight, Activity } from "lucide-react";
import { trackCtaClick } from "@/lib/analytics";
import { isTriageEnabled } from "@/lib/triageFlag";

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
    symptom: "virus_slow",
  },
];

export function HomeSymptomsSection() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <section className="section-padding" aria-labelledby="home-sintomas" data-home-symptoms>
      <div className="container-custom max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-2">
          Comece pelo que está acontecendo
        </p>
        <h2 id="home-sintomas" className="font-display text-2xl md:text-3xl font-bold mb-6">
          Qual problema você está enfrentando?
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_SYMPTOMS.map((s) => (
            <li key={s.to}>
              <Link
                to={s.to}
                onClick={(event) => {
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

                  event.preventDefault();
                  trackCtaClick({
                    surface: "quick_form",
                    cta_id: "home_symptom_triage",
                    label: s.label,
                    destination: s.to,
                  });

                  // Reaproveita o deep-link canônico do SmartSearchWidget.
                  // UTMs e localidade explícita da URL são preservados.
                  const params = new URLSearchParams(window.location.search);
                  params.set("equipamento", s.equipment);
                  if (s.symptom) {
                    params.set("sintoma", s.symptom);
                    params.delete("symptom");
                  } else {
                    params.delete("sintoma");
                    params.delete("symptom");
                  }
                  if (!params.has("utm_source")) params.set("utm_source", "home-symptoms");

                  navigate(`${location.pathname}?${params.toString()}#triagem`);
                }}
                data-cinema-symptom-card
                className="group flex h-full min-h-11 items-start gap-3 rounded-2xl border-l-4 border-l-primary border border-border bg-card p-4 sm:p-5 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span data-cinema-symptom-icon className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-card-foreground group-hover:text-primary">
                    {s.label}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{s.hint}</span>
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
