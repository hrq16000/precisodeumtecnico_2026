import { describe, expect, it } from "vitest";
import { citiesData } from "@/data/regions";
import { servicesData } from "@/data/services";
import { cityServiceFaqHead } from "./cityServiceFaqHead";

describe("FAQPage no head SSR de serviço por cidade", () => {
  it("mantém as sete FAQs curadas de CFTV em Campo Largo", () => {
    const head = cityServiceFaqHead("campo-largo", "cftv");
    expect(head.scripts).toHaveLength(1);
    expect(JSON.parse(head.scripts![0].children).mainEntity).toHaveLength(7);
  });

  it("mantém exatamente as perguntas e respostas do catálogo para toda a matriz", () => {
    for (const city of Object.keys(citiesData)) {
      for (const [service, data] of Object.entries(servicesData)) {
        const head = cityServiceFaqHead(city, service);
        if (!data.faqs.length) {
          expect(head.scripts).toBeUndefined();
          continue;
        }
        expect(head.scripts).toHaveLength(1);
        const schema = JSON.parse(head.scripts![0].children);
        expect(schema["@type"]).toBe("FAQPage");
        expect(schema.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => ({
          question: q.name,
          answer: q.acceptedAnswer.text,
        }))).toEqual(data.faqs);
      }
    }
  });

  it.each([
    ["cidade-invalida", "cftv"],
    ["campo-largo", "servico-invalido"],
    ["constructor", "cftv"],
    ["campo-largo", "__proto__"],
  ])("não emite FAQ para combinação inválida %s/%s", (city, service) => {
    expect(cityServiceFaqHead(city, service)).toEqual({});
  });
});
