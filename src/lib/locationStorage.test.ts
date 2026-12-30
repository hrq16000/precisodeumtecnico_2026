import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  FULL_LOCATION_KEY,
  REGION_LOCATION_KEY,
  LEGACY_REVERSE_CACHE_KEY,
  migrateLegacyLocation,
  normalizeUf,
  readFullLocation,
  sanitizeLocation,
  writeFullLocation,
} from "./locationStorage";
import { readStoredLocation } from "./whatsapp";
import { reverseGeocode } from "./reverseGeocode";

describe("PDT location minimization", () => {
  beforeEach(() => {
    const entries = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => entries.get(k) ?? null,
      setItem: (k: string, v: string) => entries.set(k, v),
      removeItem: (k: string) => entries.delete(k),
      clear: () => entries.clear(),
      get length() {
        return entries.size;
      },
    });
  });
  afterEach(() => vi.unstubAllGlobals());
  it("sanitizes old GPS records even before migration and strips inferred address from CTA", () => {
    localStorage.setItem(
      FULL_LOCATION_KEY,
      JSON.stringify({
        city: "Curitiba",
        uf: "Paraná",
        source: "gps",
        latitude: -25.43723,
        longitude: -49.2916,
        accuracy: 20,
        neighborhood: "Batel",
        street: "Inferred",
        number: "12",
        postalCode: "80000-000",
      }),
    );
    localStorage.setItem(
      LEGACY_REVERSE_CACHE_KEY,
      JSON.stringify({
        "-25.4372,-49.2916": { at: 1, data: { street: "Inferred" } },
      }),
    );
    localStorage.setItem(
      "pdt_order_draft",
      JSON.stringify({ street: "Manually entered at checkout" }),
    );
    expect(readStoredLocation()).toMatchObject({
      city: "Curitiba",
      neighborhood: "Batel",
      address: undefined,
      source: "gps",
    });
    migrateLegacyLocation();
    migrateLegacyLocation();
    const raw = JSON.parse(localStorage.getItem(FULL_LOCATION_KEY)!);
    expect(raw).toEqual({
      city: "Curitiba",
      uf: "PR",
      source: "gps",
      neighborhood: "Batel",
    });
    expect(localStorage.getItem(LEGACY_REVERSE_CACHE_KEY)).toBeNull();
    expect(localStorage.getItem("pdt_order_draft")).toContain(
      "Manually entered",
    );
  });
  it("never retains a GPS trace or address from a record labeled manual but derived from GPS", () => {
    const p = sanitizeLocation({
      city: "Pinhais",
      uf: "PR",
      source: "manual",
      street: "Inferred",
      latitude: 1,
      longitude: 2,
    });
    expect(p).toMatchObject({ city: "Pinhais", source: "manual" });
    expect(p?.street).toBeUndefined();
    expect(p).not.toHaveProperty("latitude");
  });
  it("preserves explicitly entered manual addresses and city", () => {
    writeFullLocation({
      city: "Pinhais",
      uf: "PR",
      source: "manual",
      street: "Rua informada",
      number: "42",
      neighborhood: "Centro",
    });
    migrateLegacyLocation();
    expect(readFullLocation()).toMatchObject({
      city: "Pinhais",
      street: "Rua informada",
      number: "42",
      source: "manual",
    });
    expect(readStoredLocation().address).toBe("Rua informada, 42");
  });
  it("rejects coordinate-only entries and normalizes a usable legacy fallback", () => {
    localStorage.setItem(
      FULL_LOCATION_KEY,
      JSON.stringify({ source: "gps", latitude: 1, longitude: 2 }),
    );
    localStorage.setItem(
      REGION_LOCATION_KEY,
      JSON.stringify({
        city: "São Paulo",
        region: "BR-SP",
        source: "ip",
        neighborhood: "Inventado",
        street: "Inventado",
      }),
    );
    migrateLegacyLocation();
    expect(localStorage.getItem(FULL_LOCATION_KEY)).toBeNull();
    expect(readStoredLocation()).toMatchObject({
      city: "São Paulo",
      neighborhood: undefined,
      address: undefined,
      source: "ip",
    });
    expect(normalizeUf("São Paulo")).toBe("SP");
    expect(normalizeUf("ZZ")).toBeUndefined();
    expect(
      sanitizeLocation({ city: "Paris", country: "FR", source: "ip" }),
    ).toBeNull();
  });
  it("reverse lookup is coarse, no-store, municipality only; ignores address from response", async () => {
    const mocked = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            address: {
              city: "Curitiba",
              state: "Paraná",
              country_code: "br",
              road: "Sensitive",
              house_number: "51",
              postcode: "80000-000",
              suburb: "Batel",
            },
          }),
        ),
    );
    vi.stubGlobal("fetch", mocked);
    try {
      const r = await reverseGeocode(-25.43723, -49.29167);
      expect(r.data).toEqual({ city: "Curitiba", uf: "PR", country: "BR" });
      const [url, init] = mocked.mock.calls[0] as unknown as [
        string,
        RequestInit,
      ];
      const params = new URL(url).searchParams;
      expect(params.get("lat")).toBe("-25.44");
      expect(params.get("lon")).toBe("-49.29");
      expect(params.get("zoom")).toBe("10");
      expect(init.cache).toBe("no-store");
      expect(localStorage.getItem(LEGACY_REVERSE_CACHE_KEY)).toBeNull();
    } finally {
      vi.unstubAllGlobals();
    }
  });
  it("fails closed on non-Brazilian/invalid positions without persisting", async () => {
    const mocked = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            address: {
              city: "Paris",
              state: "Île-de-France",
              country_code: "fr",
            },
          }),
        ),
    );
    vi.stubGlobal("fetch", mocked);
    try {
      expect((await reverseGeocode(48.8566, 2.3522)).ok).toBe(false);
      expect((await reverseGeocode(NaN, 2)).ok).toBe(false);
      expect(mocked).toHaveBeenCalledTimes(1);
      expect(localStorage.length).toBe(0);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
