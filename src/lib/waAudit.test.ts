import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildWaAuditRow } from "./waAudit";
import { resolveDirectWaAudit, sanitizeWaAuditHref } from "./waAuditPrivacy";
import { __resetWaAttributionForTests } from "./waAttribution";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

describe("wa_bypass_events — minimização de dados", () => {
  beforeEach(() => {
    __resetWaAttributionForTests();
    sessionStorage.clear();
    window.history.replaceState(null, "", "/assistencia-tecnica-curitiba?utm_source=google&utm_medium=cpc&utm_campaign=assist_cwb&utm_term=fixture&gclid=FIXTURE_CLICK&description=FIXTURE_TEXT#agendamento");
  });
  afterEach(() => {
    sessionStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it.each([
    ["https://wa.me/123456?text=FIXTURE_TEXT#anything", "https://wa.me/"],
    ["https://api.whatsapp.com/send?phone=123456&text=FIXTURE_TEXT", "https://api.whatsapp.com/"],
    ["whatsapp://send?phone=123456&text=FIXTURE_TEXT", "whatsapp:"],
    ["tel:+123456", "tel:"],
    ["https://wa.me.example.test/private", null],
    ["https://example.test/?text=FIXTURE_TEXT", null],
    ["https://name:secret@wa.me/123456", null],
    [null, null],
  ])("normaliza %s sem carregar identificadores", (href, expected) => {
    expect(sanitizeWaAuditHref(href)).toBe(expected);
  });

  it("não serializa coordenadas cruas mesmo se campos extras chegarem ao builder", () => {
    const payload = {
      source: "landing-curitiba",
      kind: "whatsapp" as const,
      bypass: true,
      latitude: -25.4284,
      longitude: -49.2733,
      lat: -25.4284,
      lng: -49.2733,
      accuracy: 8,
    } as Parameters<typeof buildWaAuditRow>[0];

    const row = buildWaAuditRow(payload);
    for (const key of ["latitude", "longitude", "lat", "lng", "accuracy"]) {
      expect(row).not.toHaveProperty(key);
    }
    expect(JSON.stringify(row)).not.toMatch(/-25\.4284|-49\.2733/);
  });

  it("mantém a origem factual e a atribuição privada, sem URL completa ou gclid", () => {
    const row = buildWaAuditRow({
      source: "landing-curitiba",
      category: "videogame",
      kind: "whatsapp",
      href: "https://wa.me/123456?text=FIXTURE_TEXT",
      bypass: false,
      sessionId: "test-session",
    });
    expect(row).toMatchObject({
      source: "landing-curitiba",
      category: "videogame",
      kind: "whatsapp",
      bypass: false,
      page_path: "/assistencia-tecnica-curitiba",
      href: "https://wa.me/",
      channel: "pago",
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "assist_cwb",
    });
    expect(JSON.stringify(row)).not.toMatch(/FIXTURE_|123456|utm_term|gclid/);
  });
});


describe("auditoria de CTA direto", () => {
  const anchor = () => {
    const a = document.createElement("a");
    a.href = "https://wa.me/123456?text=PRIVATE_FIXTURE";
    a.dataset.waSource = "landing-curitiba";
    a.dataset.triageCategory = "pc_notebook";
    return a;
  };

  it("registra o CTA real no kill-switch sem transportar mensagem/número", () => {
    expect(resolveDirectWaAudit(anchor(), false)).toEqual({
      source: "landing-curitiba", kind: "whatsapp", href: "https://wa.me/",
      category: "pc_notebook", bypass: true,
    });
  });

  it("fluxo interceptado não é duplicado; rodapé isento continua registrado", () => {
    const a = anchor();
    expect(resolveDirectWaAudit(a, true)).toBeNull();
    a.dataset.waKeep = "footer";
    a.dataset.waSource = "footer";
    expect(resolveDirectWaAudit(a, true)).toMatchObject({ source: "footer", bypass: true });
  });

  it("não registra outros destinos e distingue telefone", () => {
    const a = anchor();
    a.href = "https://wa.me.example.invalid/";
    expect(resolveDirectWaAudit(a, false)).toBeNull();
    expect(resolveDirectWaAudit(null, false)).toBeNull();
    a.href = "tel:+123456";
    expect(resolveDirectWaAudit(a, false)).toMatchObject({ href: "tel:", kind: "tel" });
  });
});
