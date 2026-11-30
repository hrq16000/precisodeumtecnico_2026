/**
 * Atribuição de origem (first-touch por sessão) para cliques em CTAs do WhatsApp.
 * Guarda apenas UTM sanitizadas e o domínio de referência — nunca dados pessoais.
 */
export type WaChannel = "direto" | "organico" | "pago" | "social" | "referencia" | "email" | "outro";

export interface WaAttribution {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer_host: string | null;
  channel: WaChannel;
}

const KEY = "wa_attr_v1";
const SEARCH = ["google.", "bing.", "duckduckgo.", "yahoo.", "ecosia.", "yandex."];
const SOCIAL = ["facebook.", "instagram.", "t.co", "twitter.", "x.com", "linkedin.", "tiktok.", "youtube.", "whatsapp.", "pinterest."];

const clean = (v: string | null, max: number) => {
  if (!v) return null;
  const s = v.trim().toLowerCase().replace(/[^a-z0-9._\-+ ]/g, "").slice(0, max);
  return s || null;
};

export function classifyChannel(
  medium: string | null,
  source: string | null,
  referrerHost: string | null,
  ownHost: string,
): WaChannel {
  const m = medium ?? "";
  if (/^(cpc|ppc|paid|ads?|display|cpm)/.test(m)) return "pago";
  if (m === "email" || m === "newsletter") return "email";
  if (/social/.test(m)) return "social";
  if (m === "organic") return "organico";
  if (source || m) return "outro";
  if (!referrerHost || referrerHost === ownHost || referrerHost.endsWith(`.${ownHost}`)) return "direto";
  if (SEARCH.some((d) => referrerHost.includes(d))) return "organico";
  if (SOCIAL.some((d) => referrerHost.includes(d))) return "social";
  return "referencia";
}

export function computeAttribution(search: string, referrer: string, ownHost: string): WaAttribution {
  const p = new URLSearchParams(search);
  const utm_source = clean(p.get("utm_source"), 100);
  const utm_medium = clean(p.get("utm_medium"), 100);
  const utm_campaign = clean(p.get("utm_campaign"), 150);
  let referrer_host: string | null = null;
  try {
    referrer_host = referrer ? new URL(referrer).hostname.replace(/^www\./, "").slice(0, 255) : null;
  } catch {
    referrer_host = null;
  }
  const own = ownHost.replace(/^www\./, "");
  if (referrer_host === own) referrer_host = null;
  return {
    utm_source,
    utm_medium,
    utm_campaign,
    referrer_host,
    channel: p.get("gclid") ? "pago" : classifyChannel(utm_medium, utm_source, referrer_host, own),
  };
}

// Captura volátil no bootstrap cliente, antes de uma troca de rota SPA.
// A persistência continua ocorrendo apenas no primeiro registro de auditoria.
let initialAttribution: WaAttribution | null = null;
export function primeWaAttribution(): void {
  if (typeof window === "undefined" || initialAttribution) return;
  initialAttribution = computeAttribution(window.location.search, document.referrer, window.location.hostname);
}

/** Primeira origem da sessão; reaproveitada em todos os cliques seguintes. */
export function getSessionAttribution(): WaAttribution | null {
  if (typeof window === "undefined") return null;
  primeWaAttribution();
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return JSON.parse(saved) as WaAttribution;
    sessionStorage.setItem(KEY, JSON.stringify(initialAttribution));
  } catch {
    // Storage indisponível não deve apagar a atribuição em memória.
  }
  return initialAttribution;
}

export function __resetWaAttributionForTests(): void {
  initialAttribution = null;
}
