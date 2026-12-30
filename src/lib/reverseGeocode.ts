import { normalizeUf } from "./locationStorage";

/** GPS is an explicit last resort. Reverse lookup is municipality-only, no
 * coordinate cache, no address, and no raw device position retained. */
export interface ReverseGeocodeResult {
  city: string;
  uf: string;
  country: "BR";
}
export interface ReverseGeocodeOutcome {
  ok: boolean;
  data?: ReverseGeocodeResult;
  fromCache?: boolean;
  durationMs?: number;
  status?: number;
  reason?: string;
}
export async function reverseGeocode(
  lat: number,
  lon: number,
  opts: { signal?: AbortSignal } = {},
): Promise<ReverseGeocodeOutcome> {
  const started = performance.now();
  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    Math.abs(lat) > 90 ||
    Math.abs(lon) > 180
  )
    return { ok: false, reason: "invalid_position" };
  try {
    // Existing provider, coarse projection only (approximately 1km).
    const params = new URLSearchParams({
      format: "json",
      lat: lat.toFixed(2),
      lon: lon.toFixed(2),
      zoom: "10",
      addressdetails: "1",
    });
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?${params}`,
      {
        headers: { "Accept-Language": "pt-BR" },
        signal: opts.signal,
        cache: "no-store",
      },
    );
    const durationMs = performance.now() - started;
    if (!res.ok)
      return {
        ok: false,
        durationMs,
        status: res.status,
        reason: `http_${res.status}`,
      };
    const json = await res.json().catch(() => null);
    const a = json?.address;
    const city = a?.city ?? a?.town ?? a?.municipality ?? a?.village;
    const uf = normalizeUf(a?.["ISO3166-2-lvl4"] ?? a?.state_code ?? a?.state);
    if (
      a?.country_code?.toLowerCase() !== "br" ||
      typeof city !== "string" ||
      !city.trim() ||
      !uf
    )
      return { ok: false, durationMs, status: res.status, reason: "empty" };
    return {
      ok: true,
      data: { city: city.trim(), uf, country: "BR" },
      fromCache: false,
      durationMs,
      status: res.status,
    };
  } catch (error) {
    return {
      ok: false,
      durationMs: performance.now() - started,
      reason:
        error instanceof Error && error.name === "AbortError"
          ? "abort"
          : "network",
    };
  }
}
