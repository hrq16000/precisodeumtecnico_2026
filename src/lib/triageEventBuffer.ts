/**
 * Buffer persistente de eventos de triagem em localStorage.
 *
 * Motivação: eventos `triage_back`, `triage_auto_advance` e
 * `triage_cta_intercept` são úteis para diagnóstico do funil mesmo quando
 * o usuário sai da página antes de terminar o wizard. A fila em memória
 * (`window.__PDT_ANALYTICS_QUEUE__`) evapora nesse caso. Este buffer
 * espelha esses três eventos em localStorage e é drenado (flush) quando:
 *   - o wizard completa (triage_complete), ou
 *   - o wizard é fechado / desmonta.
 *
 * Sem PII: só campos categóricos já aceitos pela allowlist do
 * `localAnalytics`. Nunca envia payload — apenas expõe leitura para
 * o próprio código do app (e testes).
 */

import { triageTelemetryPath, triageTelemetryToken } from "./triageTelemetry";

export type BufferedTriageEvent = {
  event: "triage_back" | "triage_auto_advance" | "triage_cta_intercept" | "triage_qualification" | "triage_popup_blocked";
  ts: number;
  source?: string;
  step_id?: string;
  page_path?: string;
  surface?: string;
};

const STORAGE_KEY = "pdt_triage_event_buffer_v1";
const MAX_BUFFER = 100;

const EVENTS = new Set<BufferedTriageEvent["event"]>([
  "triage_back", "triage_auto_advance", "triage_cta_intercept",
  "triage_qualification", "triage_popup_blocked",
]);

/** Rebuild explicitly on both read and write; TypeScript alone cannot strip legacy keys. */
function sanitizeRow(raw: unknown): BufferedTriageEvent | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const v = raw as Record<string, unknown>;
  if (typeof v.event !== "string" || !EVENTS.has(v.event as BufferedTriageEvent["event"])) return undefined;
  if (typeof v.ts !== "number" || !Number.isFinite(v.ts) || v.ts < 0) return undefined;
  const event: BufferedTriageEvent = { event: v.event as BufferedTriageEvent["event"], ts: v.ts };
  const source = triageTelemetryToken(v.source);
  const step = triageTelemetryToken(v.step_id);
  const surface = triageTelemetryToken(v.surface);
  const path = triageTelemetryPath(v.page_path);
  if (source) event.source = source;
  if (step) event.step_id = step;
  if (surface) event.surface = surface;
  if (path) event.page_path = path;
  return event;
}

function safeParse(raw: string | null): BufferedTriageEvent[] {
  if (!raw) return [];
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v)
      ? v.map(sanitizeRow).filter((row): row is BufferedTriageEvent => row !== undefined).slice(-MAX_BUFFER)
      : [];
  } catch {
    return [];
  }
}

export function persistTriageEvent(ev: Omit<BufferedTriageEvent, "ts">): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    const list = safeParse(window.localStorage.getItem(STORAGE_KEY));
    const row = sanitizeRow({ ...ev, ts: Date.now() });
    if (row) list.push(row);
    while (list.length > MAX_BUFFER) list.shift();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* silencioso — telemetria nunca quebra UX */
  }
}

export function readBufferedTriageEvents(): BufferedTriageEvent[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const list = safeParse(raw);
    // Remove campos antigos também do storage, sem expô-los ao leitor.
    if (raw !== null && raw !== JSON.stringify(list)) {
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch { /* noop */ }
    }
    return list;
  } catch {
    return [];
  }
}

/**
 * Drena o buffer. Devolve os eventos removidos para o chamador poder
 * empurrá-los para a fila em memória (dataLayer local) ou expor em
 * `window.__PDT_TRIAGE_BUFFER_FLUSHED__` para inspeção em testes.
 */
export function flushTriageEventBuffer(): BufferedTriageEvent[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const list = safeParse(window.localStorage.getItem(STORAGE_KEY));
    window.localStorage.removeItem(STORAGE_KEY);
    (window as unknown as { __PDT_TRIAGE_BUFFER_FLUSHED__?: BufferedTriageEvent[] }).__PDT_TRIAGE_BUFFER_FLUSHED__ = list;
    return list;
  } catch {
    return [];
  }
}

/** Helper de teste. */
export function __resetTriageEventBufferForTests(): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage?.removeItem(STORAGE_KEY);
      delete (window as unknown as { __PDT_TRIAGE_BUFFER_FLUSHED__?: unknown }).__PDT_TRIAGE_BUFFER_FLUSHED__;
    }
  } catch {
    /* noop */
  }
}
