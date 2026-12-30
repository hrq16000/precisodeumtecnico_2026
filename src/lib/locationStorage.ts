/** Privacy boundary for local visitor location; never store device coordinates. */
export const OPEN_SMART_LOCATION_EVENT = "pdt-open-smart-location";
export const FULL_LOCATION_KEY = "user_location_full_v1";
export const REGION_LOCATION_KEY = "user_region_v1";
export const LEGACY_REVERSE_CACHE_KEY = "reverse_geocode_cache_v1";
export const UFS = new Set(
  "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(
    " ",
  ),
);
const states: Record<string, string> = {
  acre: "AC",
  alagoas: "AL",
  amapa: "AP",
  amazonas: "AM",
  bahia: "BA",
  ceara: "CE",
  "distrito federal": "DF",
  "espirito santo": "ES",
  goias: "GO",
  maranhao: "MA",
  "mato grosso": "MT",
  "mato grosso do sul": "MS",
  "minas gerais": "MG",
  para: "PA",
  paraiba: "PB",
  parana: "PR",
  pernambuco: "PE",
  piaui: "PI",
  "rio de janeiro": "RJ",
  "rio grande do norte": "RN",
  "rio grande do sul": "RS",
  rondonia: "RO",
  roraima: "RR",
  "santa catarina": "SC",
  "sao paulo": "SP",
  sergipe: "SE",
  tocantins: "TO",
};
export type LocationSource = "manual" | "gps" | "ip";
export interface StoredLocation {
  city?: string;
  uf?: string;
  neighborhood?: string;
  street?: string;
  number?: string;
  complement?: string;
  source?: LocationSource;
  savedAt?: string;
}
function clean(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}
export function normalizeUf(value: unknown): string | undefined {
  const item = clean(value);
  if (!item) return;
  const iso = item.toUpperCase().replace(/^BR-/, "");
  if (UFS.has(iso)) return iso;
  return states[
    item
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
  ];
}
export function sanitizeLocation(raw: unknown): StoredLocation | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const value = raw as Record<string, unknown>;
  const city = clean(value.city);
  if (!city) return null;
  const country = clean(value.country)?.toLowerCase();
  if (country && !["br", "brasil", "brazil"].includes(country)) return null;
  const source =
    value.source === "gps" || value.source === "ip" || value.source === "manual"
      ? value.source
      : undefined;
  // Unknown/legacy provenance is never enough to expose a precise address.
  const gpsTrace = [
    "latitude",
    "longitude",
    "accuracy",
    "detectedAt",
    "reverseGeocodedAt",
  ].some((key) => value[key] != null);
  const explicitAddress = source === "manual" && !gpsTrace;
  // A GPS-derived neighborhood is eligible only when accuracy was sufficient,
  // or it was already minimized by this contract (no raw coordinates).
  const reliableNeighborhood =
    source === "manual" ||
    (source === "gps" &&
      (!gpsTrace ||
        (typeof value.accuracy === "number" && value.accuracy <= 250)));
  return {
    city,
    uf: normalizeUf(value.uf ?? value.region ?? value.state),
    neighborhood: reliableNeighborhood ? clean(value.neighborhood) : undefined,
    source,
    ...(explicitAddress
      ? {
          street: clean(value.street),
          number: clean(value.number),
          complement: clean(value.complement),
        }
      : {}),
    savedAt: clean(value.savedAt),
  };
}
export function readFullLocation(): StoredLocation | null {
  try {
    const raw = localStorage.getItem(FULL_LOCATION_KEY);
    return raw ? sanitizeLocation(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}
export function readRegionLocation(): StoredLocation | null {
  try {
    const raw = localStorage.getItem(REGION_LOCATION_KEY);
    return raw ? sanitizeLocation(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}
/** Remove exclusively the obsolete technical cache and GPS traces, not orders/drafts. */
export function migrateLegacyLocation(): void {
  try {
    localStorage.removeItem(LEGACY_REVERSE_CACHE_KEY);
    const raw = localStorage.getItem(FULL_LOCATION_KEY);
    if (raw != null) {
      const safe = readFullLocation();
      if (!safe) localStorage.removeItem(FULL_LOCATION_KEY);
      else {
        const next = JSON.stringify(safe);
        if (raw !== next) localStorage.setItem(FULL_LOCATION_KEY, next);
      }
    }
    const legacy = localStorage.getItem(REGION_LOCATION_KEY);
    if (legacy != null) {
      const safe = readRegionLocation();
      if (!safe) localStorage.removeItem(REGION_LOCATION_KEY);
      else {
        const next = JSON.stringify({
          city: safe.city,
          region: safe.uf,
          country: "BR",
          neighborhood: safe.neighborhood,
          source: safe.source,
        });
        if (legacy !== next) localStorage.setItem(REGION_LOCATION_KEY, next);
      }
    }
  } catch {
    /* storage disabled */
  }
}
export function writeFullLocation(
  payload: StoredLocation,
): StoredLocation | null {
  const safe = sanitizeLocation(payload);
  if (!safe?.city || !safe.uf || !safe.source) return null;
  try {
    localStorage.setItem(FULL_LOCATION_KEY, JSON.stringify(safe));
  } catch {
    /* storage disabled */
  }
  return safe;
}
