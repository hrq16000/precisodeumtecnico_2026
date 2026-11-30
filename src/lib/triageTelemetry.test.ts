import { beforeEach, describe, expect, it } from "vitest";
import {
  __resetTriageEventBufferForTests, flushTriageEventBuffer,
  persistTriageEvent, readBufferedTriageEvents,
} from "./triageEventBuffer";
import { __resetLocalAnalyticsForTests, pushLocalAnalyticsEvent, readLocalAnalyticsQueue } from "./localAnalytics";
import { triageQualificationTags } from "./triageTelemetry";

const key = "pdt_triage_event_buffer_v1";
const privateFields = {
  lead_name: "Pessoa Fixture", city: "Cidade Fixture", neighborhood: "Bairro Fixture",
  page_url: "https://example.invalid/?secret=fixture", phone: "fixture-phone",
  symptom_label: "Descrição livre fixture", email: "qa@example.invalid",
};
const base = { event: "triage_qualification" as const, source: "keyword_pc", page_path: "/triagem-preview?secret=fixture#hash" };

describe("minimização de telemetria da triagem", () => {
  beforeEach(() => {
    __resetTriageEventBufferForTests();
    __resetLocalAnalyticsForTests();
  });

  it("reconstrói a gravação persistente, sem campos extras nem query/hash", () => {
    persistTriageEvent({ ...base, ...privateFields });
    expect(JSON.parse(localStorage.getItem(key)!)).toEqual([
      { event: base.event, ts: expect.any(Number), source: base.source, page_path: "/triagem-preview" },
    ]);
  });

  it("limpa registros legados quando lidos, inclusive o próprio storage", () => {
    localStorage.setItem(key, JSON.stringify([{ ...base, ...privateFields, ts: 123 }]));
    const clean = [{ event: base.event, ts: 123, source: base.source, page_path: "/triagem-preview" }];
    expect(readBufferedTriageEvents()).toEqual(clean);
    expect(JSON.parse(localStorage.getItem(key)!)).toEqual(clean);
    expect(flushTriageEventBuffer()).toEqual(clean);
    expect(localStorage.getItem(key)).toBeNull();
  });

  it("flush direto também elimina campos legados e descarta linhas inválidas", () => {
    localStorage.setItem(key, JSON.stringify([null, { event: "bad", ts: 1 },
      { ...base, ts: "bad" }, { ...base, ...privateFields, ts: 4, source: "nome@email.invalid",
        page_path: "https://example.invalid/path?token=fixture" }]));
    expect(flushTriageEventBuffer()).toEqual([{ event: base.event, ts: 4 }]);
    expect(localStorage.getItem(key)).toBeNull();
  });

  it("mantém diagnósticos categóricos e o limite de 100 eventos", () => {
    for (let i = 0; i < 105; i++) persistTriageEvent({
      event: "triage_back", source: `keyword_${i}`, step_id: "symptom", surface: "popup", page_path: "/",
    });
    const rows = readBufferedTriageEvents();
    expect(rows).toHaveLength(100);
    expect(rows[0]).toMatchObject({ source: "keyword_5", step_id: "symptom", surface: "popup", page_path: "/" });
  });

  it("restringe a qualificação local mas mantém cidade factual de outros eventos", () => {
    pushLocalAnalyticsEvent({ ...base, ...privateFields, service: "videogame", completion_status: "completed" });
    pushLocalAnalyticsEvent({ event: "cta_click", city: "Curitiba", neighborhood: "Batel" });
    expect(readLocalAnalyticsQueue()).toEqual([
      { event: base.event, source: base.source, page_path: "/triagem-preview", service: "videogame", completion_status: "completed" },
      { event: "cta_click", city: "Curitiba", neighborhood: "Batel" },
    ]);
  });

  it("tags do Sentry aceitam apenas IDs reconhecidos e ignoram entradas extras", () => {
    const input = { ...privateFields, category: "videogame", urgency: "72h", route: "coleta" };
    expect(triageQualificationTags(input)).toEqual({ category: "videogame", urgency: "72h", route: "coleta" });
    expect(triageQualificationTags({ category: "Pessoa Fixture", urgency: "free", route: "https://x.invalid" }))
      .toEqual({ category: undefined, urgency: undefined, route: undefined });
  });
});
