import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildWaAuditRow } from "./waAudit";
import { sanitizeWaAuditHref } from "./waAuditPrivacy";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

describe("wa_bypass_events — minimização de dados", () => {
  beforeEach(() => {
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
