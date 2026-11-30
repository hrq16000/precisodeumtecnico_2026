import { describe, expect, it } from "vitest";
import { makeInitialStateV2 } from "./engine";
import { mergeTriageOpeningContext, normalizeTriageOpenDetail, resolveTriageOpeningContext } from "./deepLinkContext";

describe("contexto de abertura da triagem (V2)", () => {
  it("converte a tela quebrada em um sintoma canônico, sem pular validação", () => {
    const initial = makeInitialStateV2();
    const context = resolveTriageOpeningContext({
      source: "servicos_troca_tela_tv_curitiba", category: "tv",
      symptomSlug: "tv-tela-quebrada", city: "Curitiba",
    });
    const next = mergeTriageOpeningContext(initial, context);
    expect(next).toMatchObject({
      equipment: "tv", symptom: "screen_broken", symptomLabel: "Tela quebrada",
      currentStep: "equipment", completedSteps: [], termsAccepted: {},
      contact: { city: "Curitiba", neighborhood: "" },
    });
    expect(initial.equipment).toBeUndefined();
    expect(initial.contact.city).toBe("");
  });

  it.each([
    ["pc", "pc_notebook"], ["notebook", "pc_notebook"], ["console", "videogame"],
    ["celular", "celular_tablet"], ["som", "som_audio"], ["surface", "surface"],
  ])("traduz a categoria %s para %s", (category, expected) => {
    expect(resolveTriageOpeningContext({ category }).equipment).toBe(expected);
  });

  it("não transforma sintoma sem equivalência em diagnóstico", () => {
    for (const input of [
      { category: "tv", symptomSlug: "tv-smart-travando-apps" },
      { category: "pc", symptomSlug: "wifi-lento-instavel" },
      { category: "tv", symptomSlug: "install_config" },
      { category: "inventado", symptomSlug: "screen_broken" },
    ]) expect(resolveTriageOpeningContext(input).symptom).toBeUndefined();
  });

  it("aceita preclassify legado e dá prioridade aos campos explícitos", () => {
    expect(normalizeTriageOpenDetail({
      source: "bairro", city: "Pinhais",
      preclassify: { category: "tv", symptomSlug: "tv-tela-quebrada", city: "Curitiba", neighborhood: "Weissópolis" },
    })).toMatchObject({ source: "bairro", category: "tv", symptomSlug: "tv-tela-quebrada", city: "Pinhais", neighborhood: "Weissópolis" });
  });

  it("usa rótulos reais no formulário, preservando slugs no evento", () => {
    const detail = { category: "tv", city: "sao-jose-dos-pinhais", cityLabel: "São José dos Pinhais",
      neighborhood: "costeira", neighborhoodLabel: "Costeira" };
    expect(normalizeTriageOpenDetail(detail).city).toBe("sao-jose-dos-pinhais");
    expect(resolveTriageOpeningContext(detail)).toMatchObject({ city: "São José dos Pinhais", neighborhood: "Costeira" });
  });

  it("não sobrescreve respostas do rascunho nem combina bairros de cidades distintas", () => {
    const initial = makeInitialStateV2();
    const draft = {
      ...initial, equipment: "pc_notebook" as const, symptom: "install_config",
      currentStep: "deviceDetails" as const, deviceDetails: { power: "boots_ok" },
      contact: { ...initial.contact, city: "Curitiba", neighborhood: "" },
    };
    const next = mergeTriageOpeningContext(draft, resolveTriageOpeningContext({
      category: "tv", symptomSlug: "tv-tela-quebrada", city: "Pinhais", neighborhood: "Weissópolis",
    }));
    expect(next).toEqual(draft);
    expect(mergeTriageOpeningContext(draft, { city: "curitiba", neighborhood: "Batel" }).contact.neighborhood).toBe("Batel");
  });

  it("não substitui descrição livre, nem atribui cidade a bairro previamente editado", () => {
    const initial = makeInitialStateV2();
    const draft = { ...initial, equipment: "tv" as const, symptomCustom: "Relato do visitante",
      contact: { ...initial.contact, neighborhood: "Batel" } };
    const next = mergeTriageOpeningContext(draft, { equipment: "tv", symptom: "screen_broken", city: "Pinhais" });
    expect(next).toEqual(draft);
  });
});
