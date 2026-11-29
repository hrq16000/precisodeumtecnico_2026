import { describe, expect, it } from "vitest";
import { makeInitialStateV2 } from "@/lib/triage/engine";
import { prefillTriageFromCta } from "@/lib/triage/deepLinkContext";

describe("CTA → triagem V2: preenchimento contextual", () => {
  it("aceita o equipamento canônico vindo do assistente de sintomas", () => {
    const state = makeInitialStateV2();
    const next = prefillTriageFromCta(state, { category: "pc_notebook" });
    expect(next.equipment).toBe("pc_notebook");
    expect(state.equipment).toBeUndefined();
    expect(next.sessionId).toBe(state.sessionId);
  });

  it("traduz categoria legada e sintoma inequívoco do portal", () => {
    const state = makeInitialStateV2();
    const next = prefillTriageFromCta(state, {
      category: "tv", symptomSlug: "tv-tela-quebrada", city: "Curitiba", neighborhood: "Batel",
    });
    expect(next.equipment).toBe("tv");
    expect(next.symptom).toBe("screen_broken");
    expect(next.symptomLabel).toBe("Tela quebrada");
    expect(next.contact).toMatchObject({ city: "Curitiba", neighborhood: "Batel" });
  });

  it("não inventa sintoma ou aceita categoria inválida", () => {
    expect(prefillTriageFromCta(makeInitialStateV2(), { category: "constructor" }).equipment).toBeUndefined();
    const next = prefillTriageFromCta(makeInitialStateV2(), { category: "tv", symptomSlug: "tv-smart-travando-apps" });
    expect(next.equipment).toBe("tv");
    expect(next.symptom).toBeUndefined();
  });

  it("preserva respostas, etapa e localidade de rascunho existente", () => {
    const state = makeInitialStateV2();
    const draft = { ...state, equipment: "pc_notebook" as const, symptom: "recover_files", symptomCustom: "Descrição confirmada", currentStep: "symptom" as const,
      contact: { ...state.contact, city: "São José dos Pinhais", neighborhood: "Afonso Pena" } };
    const next = prefillTriageFromCta(draft, { category: "tv", symptomSlug: "tv-tela-quebrada", city: "Curitiba", neighborhood: "Batel" });
    expect(next).toEqual(draft);
  });

  it("não combina bairro de outra cidade nem bairro solto", () => {
    const state = makeInitialStateV2();
    const draft = { ...state, contact: { ...state.contact, city: "Curitiba" } };
    expect(prefillTriageFromCta(draft, { city: "Pinhais", neighborhood: "Centro" }).contact.neighborhood).toBe("");
    expect(prefillTriageFromCta(draft, { neighborhood: "Centro" }).contact.neighborhood).toBe("");
    expect(prefillTriageFromCta(draft, { city: "curitiba", neighborhood: "Batel" }).contact.neighborhood).toBe("Batel");
  });

  it("não sobrescreve descrição livre mesmo sem sintoma selecionado", () => {
    const state = { ...makeInitialStateV2(), symptomCustom: "Problema ainda não classificado" };
    expect(prefillTriageFromCta(state, { category: "tv", symptomSlug: "screen_broken" }).symptom).toBeUndefined();
  });
});
