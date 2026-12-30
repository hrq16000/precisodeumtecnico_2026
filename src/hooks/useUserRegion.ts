import { useEffect, useState, useCallback } from "react";
import {
  migrateLegacyLocation,
  normalizeUf,
  readFullLocation,
  readRegionLocation,
  writeFullLocation,
} from "@/lib/locationStorage";

export type UserRegion = {
  city: string;
  region?: string; // estado (UF)
  country?: string;
  neighborhood?: string;
  source: "gps" | "ip" | "manual" | "default";
};

const STORAGE_KEY = "user_region_v1";
export const LOCATION_UPDATED_EVENT = "user-location-updated";

const DEFAULT_REGION: UserRegion = {
  city: "",
  region: undefined,
  country: "BR",
  source: "default",
};

// Local choice overrides automatic GeoIP; raw GPS is never read here.
function readStored(): UserRegion | null {
  const p = readFullLocation() ?? readRegionLocation();
  if (!p?.city) return null;
  return {
    city: p.city,
    region: p.uf,
    neighborhood: p.neighborhood,
    country: "BR",
    source: p.source ?? "ip",
  };
}

function writeStored(region: UserRegion) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(region));
    window.dispatchEvent(new Event(LOCATION_UPDATED_EVENT));
  } catch {
    /* noop */
  }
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
      if (
        data?.success !== false &&
        typeof data?.city === "string" &&
        data.city.trim() &&
        data.country_code === "BR" &&
        normalizeUf(data.region_code || data.region)
      ) {
        return {
          city: data.city.trim(),
          region: normalizeUf(data.region_code || data.region),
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
      if (
        typeof data?.city === "string" &&
        data.city.trim() &&
        data.country_code === "BR" &&
        normalizeUf(data.region_code || data.region)
      ) {
        return {
          city: data.city.trim(),
          region: normalizeUf(data.region_code || data.region),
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
      setRegion(s ?? DEFAULT_REGION);
    };
    migrateLegacyLocation();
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
    if (stored && (stored.source === "gps" || stored.source === "manual"))
      return;
    let cancelled = false;
    setLoading(true);
    fetchByIp()
      .then((r) => {
        if (cancelled) return;
        const latest = readStored();
        if (r && latest?.source !== "gps" && latest?.source !== "manual") {
          setRegion((cur) =>
            cur.source === "gps" || cur.source === "manual" ? cur : r,
          );
          writeFullLocation({
            city: r.city,
            uf: r.region,
            source: "ip",
            savedAt: new Date().toISOString(),
          });
          writeStored(r);
        }
        const promptedKey = "user_region_prompted_v1";
        try {
          if (!localStorage.getItem(promptedKey)) {
            setAskPrompt(true);
            localStorage.setItem(promptedKey, "1");
          }
        } catch {
          /* noop */
        }
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const setManualRegion = useCallback((city: string, uf?: string) => {
    const next: UserRegion = {
      city: city.trim(),
      region: normalizeUf(uf),
      country: "BR",
      source: "manual",
    };
    if (!next.city || !next.region) return;
    // The explicit choice overrides an earlier full-location GPS record.
    const prior = readFullLocation();
    const same =
      prior?.city?.toLocaleLowerCase("pt-BR") ===
        next.city.toLocaleLowerCase("pt-BR") && prior?.uf === next.region;
    writeFullLocation({
      ...(same && prior?.source === "manual" ? prior : {}),
      city: next.city,
      uf: next.region,
      source: "manual",
      savedAt: new Date().toISOString(),
    });
    setRegion(next);
    writeStored(next);
    setAskPrompt(false);
  }, []);

  const dismissPrompt = useCallback(() => setAskPrompt(false), []);

  return { region, loading, askPrompt, setManualRegion, dismissPrompt };
}
