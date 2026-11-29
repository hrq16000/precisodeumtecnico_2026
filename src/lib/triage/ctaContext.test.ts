import { describe, expect, it } from "vitest";
import { makeInitialStateV2 } from "@/lib/triage/engine";
import { mergeTriageContext, resolveCtaContext } from "@/lib/triage/deepLinkContext";

describe("contexto explícito de CTA → triagem V2", () => {
  it("converte tela quebrada para a opção canônica e conserva a cidade", () => {
    const context = resolveCtaContext({ category: "tv", symptomSlug: "tv-tela-quebrada", city: " Curitiba " });
    expect(mergeTriageContext(makeInitialStateV2(), context)).toMatchObject({
      equipment: "tv", symptom: "screen_broken", symptomLabel: "Tela quebrada",
      contact: { city: "Curitiba" }, currentStep: "equipment",
    });
  });

  it("resolve o nome exato da cidade do catálogo regional sem mudar o slug do CTA", () => {
    expect(resolveCtaContext({ city: "sao-jose-dos-pinhais" }).city).toBe("São José dos Pinhais");
  });

  it.each([
    ["pc", "pc_notebook"], ["notebook", "pc_notebook"], ["celular", "celular_tablet"],
    ["console", "videogame"], ["som", "som_audio"], ["surface", "surface"],
  ])("converte %s em %s", (category, equipment) => {
    expect(resolveCtaContext({ category }).equipment).toBe(equipment);
  });

  it("não inventa sintoma de Wi-Fi, Smart TV nem ID inválido", () => {
    expect(resolveCtaContext({ category: "pc", symptomSlug: "wifi-lento-instavel" }).symptom).toBeUndefined();
    expect(resolveCtaContext({ category: "tv", symptomSlug: "tv-smart-travando-apps" }).symptom).toBeUndefined();
    expect(resolveCtaContext({ category: "tv", symptomSlug: "recover_files" }).symptom).toBeUndefined();
    expect(resolveCtaContext({ category: "__proto__" }).equipment).toBeUndefined();
  });

  it("preserva equipamento, sintoma, cidade e bairro escolhidos no rascunho", () => {
    const draft = makeInitialStateV2();
    draft.equipment = "pc_notebook";
    draft.symptom = "recover_files";
    draft.contact.city = "Pinhais";
    draft.contact.neighborhood = "Centro";
    const merged = mergeTriageContext(draft, resolveCtaContext({
      category: "tv", symptomSlug: "tv-tela-quebrada", city: "Curitiba", neighborhood: "Batel",
    }));
    expect(merged).toEqual(draft);
  });

  it("não combina bairro de uma cidade diferente com a cidade já escolhida", () => {
    const draft = makeInitialStateV2();
    draft.contact.city = "São José dos Pinhais";
    expect(mergeTriageContext(draft, { city: "Curitiba", neighborhood: "Batel" }).contact)
      .toMatchObject({ city: "São José dos Pinhais", neighborhood: "" });
    expect(mergeTriageContext(draft, { city: "sao-jose-dos-pinhais", neighborhood: "Afonso Pena" }).contact)
      .toMatchObject({ city: "São José dos Pinhais", neighborhood: "Afonso Pena" });
  });
});
