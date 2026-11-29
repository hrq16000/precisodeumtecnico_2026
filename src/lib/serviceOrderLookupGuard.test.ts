import { describe, it, expect } from "vitest";
import { createServiceOrderLookupGuard } from "./serviceOrderLookupGuard";

describe("consulta pública de OS — consentimento e geração da resposta", () => {
  it("bloqueia consulta manual e polling antes do consentimento", () => {
    const guard = createServiceOrderLookupGuard();
    expect(guard.begin(false)).toBeNull();
    expect(guard.begin(true)).toBeNull();
  });

  it("revogação invalida a resposta anterior mesmo após novo aceite", () => {
    const guard = createServiceOrderLookupGuard();
    guard.setConsent(true);
    const old = guard.begin(false)!;
    guard.setConsent(false);
    guard.setConsent(true);
    const current = guard.begin(false)!;
    expect(guard.isCurrent(old)).toBe(false);
    expect(guard.finish(old)).toBe(false);
    expect(guard.isCurrent(current)).toBe(true);
  });

  it("descartar ou sair da página invalida o resultado em voo", () => {
    const guard = createServiceOrderLookupGuard();
    guard.setConsent(true);
    const ticket = guard.begin(false)!;
    guard.invalidate();
    expect(guard.isCurrent(ticket)).toBe(false);
    expect(guard.finish(ticket)).toBe(false);
  });

  it("polling não sobrepõe consulta manual e volta após ela finalizar", () => {
    const guard = createServiceOrderLookupGuard();
    guard.setConsent(true);
    const poll = guard.begin(true)!;
    const manual = guard.begin(false)!;
    expect(guard.isCurrent(poll)).toBe(false);
    expect(guard.begin(true)).toBeNull();
    expect(guard.finish(manual)).toBe(true);
    expect(guard.begin(true)).not.toBeNull();
  });
});
