// Contrato leve do lançador global; sem dependências de catálogo/engine.
/** Contrato de abertura dos CTAs existentes (inclui formato legado preclassify). */
export interface TriageOpenDetail {
  source?: string;
  category?: string;
  symptomSlug?: string;
  city?: string;
  neighborhood?: string;
  /** Rótulos exibidos ao visitante; slugs factuais continuam na telemetria. */
  cityLabel?: string;
  neighborhoodLabel?: string;
  preclassify?: Pick<TriageOpenDetail, "category" | "symptomSlug" | "city" | "neighborhood">;
}

export function knownText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function normalizeTriageOpenDetail(input?: TriageOpenDetail): TriageOpenDetail {
  const legacy = input?.preclassify;
  return {
    source: knownText(input?.source),
    category: knownText(input?.category) ?? knownText(legacy?.category),
    symptomSlug: knownText(input?.symptomSlug) ?? knownText(legacy?.symptomSlug),
    city: knownText(input?.city) ?? knownText(legacy?.city),
    neighborhood: knownText(input?.neighborhood) ?? knownText(legacy?.neighborhood),
    cityLabel: knownText(input?.cityLabel),
    neighborhoodLabel: knownText(input?.neighborhoodLabel),
  };
}
