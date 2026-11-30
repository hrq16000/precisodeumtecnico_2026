/**
 * Widget de busca inteligente.
 *
 * Combina autocomplete de cidade/bairro (a partir do índice real de rotas),
 * seleção de equipamento/serviço e duas ações:
 *   1. abrir a triagem já pré-preenchida (deep-link #triagem com querystring);
 *   2. ir direto para a página existente que melhor corresponde à busca.
 *
 * Nunca inventa rota: os destinos vêm de SEARCH_INDEX, que só contém páginas
 * publicadas.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "@/lib/router-compat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search, MessageCircle, ArrowRight, Check } from "lucide-react";
import { EQUIPMENTS } from "@/data/triage/config";
import { trackCtaClick, trackEvent } from "@/lib/analytics";

interface Place {
  label: string;
  city: string;
  bairro?: string;
}

/** Cidades e bairros extraídos das rotas reais (sem duplicar). */
function buildPlaces(index: typeof import("@/lib/searchIndex").SEARCH_INDEX): Place[] {
  const map = new Map<string, Place>();
  for (const entry of index) {
    if (entry.bairro && entry.city) {
      const key = `${entry.city}|${entry.bairro}`;
      if (!map.has(key)) map.set(key, { label: `${entry.bairro}, ${entry.city}`, city: entry.city, bairro: entry.bairro });
    } else if (entry.city) {
      if (!map.has(entry.city)) map.set(entry.city, { label: entry.city, city: entry.city });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}

async function loadSearchData() {
  const { SEARCH_INDEX, normalize, searchEntries } = await import("@/lib/searchIndex");
  return { places: buildPlaces(SEARCH_INDEX), normalize, searchEntries };
}

interface Props {
  title?: string;
  description?: string;
  className?: string;
}

export function SmartSearchWidget({
  title = "Encontre o atendimento certo",
  description = "Escolha o equipamento e informe sua região — a triagem abre já preenchida com esses dados.",
  className = "",
}: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [equipment, setEquipment] = useState<string>("");
  const [placeQuery, setPlaceQuery] = useState("");
  const [selected, setSelected] = useState<Place | null>(null);
  const [openList, setOpenList] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const listRef = useRef<HTMLUListElement>(null);
  const blurTimer = useRef<number | null>(null);
  const [searchData, setSearchData] = useState<Awaited<ReturnType<typeof loadSearchData>> | null>(null);
  const loadingSearch = useRef(false);
  const [searchPending, setSearchPending] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => () => {
    if (blurTimer.current !== null) window.clearTimeout(blurTimer.current);
  }, []);

  async function prepareSearch() {
    if (searchData || loadingSearch.current) return;
    loadingSearch.current = true;
    setSearchPending(true);
    try {
      setSearchData(await loadSearchData());
    } catch {
      // The full search link and direct triage remain available.
    } finally {
      loadingSearch.current = false;
      setSearchPending(false);
    }
  }

  const suggestions = useMemo(() => {
    if (!searchData) return [];
    const { places, normalize } = searchData;
    const q = normalize(placeQuery);
    if (!q) return places.slice(0, 8);
    return places.filter((p) => normalize(p.label).includes(q)).slice(0, 8);
  }, [placeQuery, searchData]);

  // Keep keyboard focus on the input and scroll only the suggestions panel.
  useEffect(() => {
    if (!openList || activeSuggestion < 0) return;
    const list = listRef.current;
    const row = list?.children[activeSuggestion] as HTMLElement | undefined;
    if (!list || !row) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [activeSuggestion, openList]);

  const choosePlace = (place: Place) => {
    if (blurTimer.current !== null) {
      window.clearTimeout(blurTimer.current);
      blurTimer.current = null;
    }
    setSelected(place);
    setPlaceQuery(place.label);
    setActiveSuggestion(-1);
    setOpenList(false);
  };

  const equipmentLabel = EQUIPMENTS.find((item) => item.id === equipment)?.label;
  const activeOption = openList && activeSuggestion >= 0 && activeSuggestion < suggestions.length
    ? `smart-search-place-option-${activeSuggestion}` : undefined;

  /** Melhor página existente para o par equipamento + região. */
  const bestMatch = useMemo(() => {
    const terms = [
      EQUIPMENTS.find((e) => e.id === equipment)?.label ?? "",
      selected?.bairro ?? "",
      selected?.city ?? "",
    ]
      .filter(Boolean)
      .join(" ");
    if (!searchData || !terms.trim()) return null;
    return searchData.searchEntries({ query: terms }, 1)[0] ?? null;
  }, [equipment, selected, searchData]);

  const openTriage = () => {
    const params = new URLSearchParams();
    if (equipment) params.set("equipamento", equipment);
    if (selected?.city) params.set("cidade", selected.city);
    if (selected?.bairro) params.set("bairro", selected.bairro);
    params.set("utm_source", "busca-inteligente");

    trackCtaClick({
      surface: "quick_form",
      cta_id: "smart_search_triage",
      label: "Abrir triagem pela busca inteligente",
      destination: "#triagem",
      service: equipment || undefined,
      city: selected?.city,
      bairro: selected?.bairro,
    });
    trackEvent("smart_search_submit", {
      has_equipment: Boolean(equipment),
      has_city: Boolean(selected?.city),
      has_bairro: Boolean(selected?.bairro),
    });

    navigate(`${location.pathname}?${params.toString()}#triagem`);
  };

  return (
    <div
      className={`rounded-2xl border border-border bg-card p-4 sm:p-6 md:p-7 shadow-sm ${className}`}
      data-cinema-search-panel
      data-testid="smart-search"
    >
      <div className="flex items-start gap-3 mb-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary" data-cinema-search-icon>
          <Search className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">Busca inteligente</p>
          <h2 className="text-lg md:text-2xl font-display font-bold leading-tight mb-1">{title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="smart-search-equipment" className="block text-sm font-medium mb-1.5">
            Equipamento ou serviço
          </label>
          <select
            id="smart-search-equipment"
            disabled={!ready}
            data-testid="smart-search-equipment"
            value={equipment}
            onChange={(e) => {
              setEquipment(e.target.value);
              void prepareSearch();
            }}
            className="h-12 w-full min-w-0 rounded-xl border border-input bg-background px-3 text-base md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">Selecione o equipamento</option>
            {EQUIPMENTS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.label}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <label id="smart-search-place-label" htmlFor="smart-search-place" className="block text-sm font-medium mb-1.5">
            Cidade ou bairro
          </label>
          <MapPin
            className="pointer-events-none absolute left-3 top-[42px] h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="smart-search-place"
            disabled={!ready}
            aria-busy={searchPending}
            data-testid="smart-search-place"
            className="pl-9 h-12 rounded-xl text-base md:text-sm"
            autoComplete="off"
            role="combobox"
            aria-labelledby="smart-search-place-label"
            aria-autocomplete="list"
            aria-activedescendant={activeOption}
            aria-expanded={openList && suggestions.length > 0}
            aria-controls={openList && suggestions.length > 0 ? "smart-search-place-list" : undefined}
            placeholder="Ex.: Batel, Curitiba ou Pinhais"
            value={selected ? selected.label : placeQuery}
            onChange={(e) => {
              setSelected(null);
              setPlaceQuery(e.target.value);
              setActiveSuggestion(-1);
              setOpenList(true);
              void prepareSearch();
            }}
            onFocus={() => {
              if (blurTimer.current !== null) window.clearTimeout(blurTimer.current);
              blurTimer.current = null;
              setOpenList(true);
              void prepareSearch();
            }}
            onBlur={() => {
              blurTimer.current = window.setTimeout(() => {
                setOpenList(false);
                setActiveSuggestion(-1);
                blurTimer.current = null;
              }, 150);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && openList) {
                event.preventDefault();
                setOpenList(false);
                setActiveSuggestion(-1);
                return;
              }
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                setOpenList(true);
                void prepareSearch();
                if (suggestions.length) {
                  setActiveSuggestion((previous) => {
                    if (event.key === "ArrowDown") return Math.min(previous + 1, suggestions.length - 1);
                    return previous < 0 ? suggestions.length - 1 : Math.max(0, previous - 1);
                  });
                }
                return;
              }
              if (event.key === "Enter" && activeOption) {
                event.preventDefault();
                const option = suggestions[activeSuggestion];
                if (option) choosePlace(option);
              }
            }}
          />
          <p role="status" className="text-xs text-muted-foreground">
            {openList && searchPending ? "Carregando sugestões…" : openList && searchData && placeQuery.trim() && suggestions.length === 0 ? "Nenhuma região encontrada. Ajuste a busca ou continue para a triagem." : ""}
          </p>
          {openList && suggestions.length > 0 && (
            <ul
              id="smart-search-place-list"
              data-testid="smart-search-suggestions"
              role="listbox"
              aria-labelledby="smart-search-place-label"
              ref={listRef}
              data-cinema-search-options
              className="absolute z-30 mt-1 max-h-64 w-full overflow-auto overscroll-contain rounded-xl border border-border bg-popover p-1.5 shadow-lg"
            >
              {suggestions.map((p, index) => (
                <li key={p.label}>
                  <Button
                    type="button"
                    variant="ghost"
                    role="option"
                    id={`smart-search-place-option-${index}`}
                    tabIndex={-1}
                    aria-selected={selected?.label === p.label}
                    data-active={activeSuggestion === index ? "true" : undefined}
                    className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choosePlace(p)}
                  >
                    <MapPin className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span className="min-w-0 flex-1 break-words">{p.label}</span>
                    {selected?.label === p.label && <Check className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-border/70 bg-muted/25 px-3 py-3" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Contexto da triagem</p>
        <div className="flex flex-wrap gap-2">
          <span data-cinema-context-chip data-chosen={equipmentLabel ? "true" : "false"} className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1.5 text-xs">
            {equipmentLabel ? <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            <span className="min-w-0 break-words">{equipmentLabel || "Equipamento a definir"}</span>
          </span>
          <span data-cinema-context-chip data-chosen={selected ? "true" : "false"} className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1.5 text-xs">
            {selected ? <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            <span className="min-w-0 break-words">{selected?.label || "Região a definir"}</span>
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button variant="whatsapp" disabled={!ready} onClick={openTriage} data-testid="smart-search-triage" className="min-h-12 h-auto w-full min-w-0 whitespace-normal text-center py-3">
          <MessageCircle className="w-4 h-4" /> Abrir triagem com esses dados
        </Button>
        {bestMatch ? (
          <Button variant="outline" asChild data-testid="smart-search-page" className="min-h-12 h-auto w-full min-w-0 whitespace-normal text-center py-3">
            <Link to={bestMatch.path}>
              <Search className="w-4 h-4" aria-hidden="true" /> <span className="min-w-0 break-words">Ver página: {bestMatch.title}</span>
            </Link>
          </Button>
        ) : (
          <Button variant="outline" asChild className="min-h-12 h-auto w-full min-w-0 whitespace-normal text-center py-3">
            <Link to="/busca">
              <Search className="w-4 h-4" aria-hidden="true" /> <span className="min-w-0 break-words">Busca completa por serviço e bairro</span>
            </Link>
          </Button>
        )}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Sem telefone exposto: o atendimento começa pela triagem, que define modalidade (remoto,
        visita ou coleta) e as condições em{" "}
        <Link to="/precos" className="text-primary underline underline-offset-4">
          preços
        </Link>
        .{" "}
        <Link to="/areas-atendidas" className="inline-flex items-center gap-1 text-primary hover:underline">
          Ver cobertura <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}
