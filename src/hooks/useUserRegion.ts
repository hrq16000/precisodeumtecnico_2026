import { useEffect, useState, useCallback } from "react";

export type UserRegion = {
  city: string;
  region?: string; // estado (UF)
  country?: string;
  neighborhood?: string;
  source: "gps" | "ip" | "manual" | "default";
};

const STORAGE_KEY = "user_region_v1";
const FULL_KEY = "user_location_full_v1";
export const LOCATION_UPDATED_EVENT = "user-location-updated";

const DEFAULT_REGION: UserRegion = {
  city: "Curitiba",
  region: "PR",
  country: "BR",
  source: "default",
};

// Prioridade: GPS > manual (full) > manual (region) > IP > default.
// Lê tanto `user_location_full_v1` (SmartLocationPrompt/GPS) quanto
// `user_region_v1` (fallback legado). O primeiro vence quando presente.
function readStored(): UserRegion | null {
  try {
    const raw = localStorage.getItem(FULL_KEY);
    if (raw) {
      const p = JSON.parse(raw) as {
        city?: string; uf?: string; neighborhood?: string; source?: string;
      };
      if (p?.city) {
        return {
          city: p.city,
          region: p.uf,
          neighborhood: p.neighborhood,
          country: "BR",
          source: (p.source === "gps" || p.source === "manual" || p.source === "ip")
            ? p.source
            : "manual",
        };
      }
    }
  } catch { /* noop */ }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserRegion;
    if (parsed && typeof parsed.city === "string" && parsed.city.length > 0) return parsed;
  } catch { /* noop */ }
  return null;
}

function sameRegion(a: UserRegion | null, b: UserRegion | null): boolean {
  return !!a && !!b &&
    a.city === b.city &&
    a.region === b.region &&
    a.country === b.country &&
    a.neighborhood === b.neighborhood &&
    a.source === b.source;
}

function writeStored(region: UserRegion) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw && sameRegion(JSON.parse(raw) as UserRegion, region)) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(region));
    window.dispatchEvent(new Event(LOCATION_UPDATED_EVENT));
  } catch { /* noop */ }
}

async function fetchByIp(): Promise<UserRegion | null> {
  // Try ipwho.is first (free, no key, https, CORS-enabled)
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const res = await fetch("https://ipwho.is/", { signal: ctl.signal });
    clearTimeout(t);
    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false && data.city) {
        return {
          city: data.city as string,
          region: (data.region_code || data.region) as string | undefined,
          country: data.country_code as string | undefined,
          source: "ip",
        };
      }
    }
  } catch {
    /* fallback */
  }
  // Fallback: ipapi.co
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const res = await fetch("https://ipapi.co/json/", { signal: ctl.signal });
    clearTimeout(t);
    if (res.ok) {
      const data = await res.json();
      if (data && data.city) {
        return {
          city: data.city as string,
          region: (data.region_code || data.region) as string | undefined,
          country: data.country_code as string | undefined,
          source: "ip",
        };
      }
    }
  } catch {
    /* noop */
  }
  return null;
}

// All consumers (header, Hero and location dialog) share one IP lookup per tab.
// The promise and result are only populated from client effects, so SSR stays request-safe.
let ipLookupPromise: Promise<UserRegion | null> | null = null;
let ipLookupResult: UserRegion | null | undefined;

function fetchByIpOnce(): Promise<UserRegion | null> {
  if (ipLookupResult !== undefined) return Promise.resolve(ipLookupResult);
  if (!ipLookupPromise) {
    ipLookupPromise = fetchByIp()
      .then((result) => {
        ipLookupResult = result;
        return result;
      })
      .catch(() => {
        ipLookupResult = null;
        return null;
      })
      .finally(() => {
        ipLookupPromise = null;
      });
  }
  return ipLookupPromise;
}

export function useUserRegion() {
  // SSR-safe: inicializa com o default (igual ao HTML do servidor) e só lê
  // localStorage após a hidratação, evitando mismatch server/client.
  const [region, setRegion] = useState<UserRegion>(DEFAULT_REGION);
  const [loading, setLoading] = useState(false);
  const [askPrompt, setAskPrompt] = useState(false);

  // Escuta atualizações do SmartLocationPrompt (mesma aba) e de outras abas.
  useEffect(() => {
    const refresh = () => {
      const s = readStored();
      if (s) {
        setRegion((current) => sameRegion(current, s) ? current : s);
      } else if (!ipLookupPromise) {
        // A location reset invalidates the cached IP result for the next mount.
        ipLookupResult = undefined;
      }
    };
    refresh(); // aplica valor persistido após a hidratação
    window.addEventListener(LOCATION_UPDATED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(LOCATION_UPDATED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    const stored = readStored();
    // GPS / manual têm prioridade absoluta sobre IP.
    if (stored && (stored.source === "gps" || stored.source === "manual")) return;
    let cancelled = false;
    setLoading(true);
    fetchByIpOnce()
      .then((r) => {
        if (cancelled) return;
        const latest = readStored();
        if (r && latest?.source !== "gps" && latest?.source !== "manual") {
          setRegion((cur) =>
            cur.source === "gps" || cur.source === "manual" || sameRegion(cur, r) ? cur : r,
          );
          writeStored(r);
        }
        const promptedKey = "user_region_prompted_v1";
        try {
          if (!localStorage.getItem(promptedKey)) {
            setAskPrompt(true);
            localStorage.setItem(promptedKey, "1");
          }
        } catch { /* noop */ }
      })
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, []);

  const setManualRegion = useCallback((city: string, uf?: string) => {
    const next: UserRegion = {
      city: city.trim(),
      region: uf?.trim() || undefined,
      country: "BR",
      source: "manual",
    };
    setRegion(next);
    writeStored(next);
    setAskPrompt(false);
  }, []);

  const dismissPrompt = useCallback(() => setAskPrompt(false), []);

  return { region, loading, askPrompt, setManualRegion, dismissPrompt };
}
