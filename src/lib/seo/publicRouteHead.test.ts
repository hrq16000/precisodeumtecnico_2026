import { describe, expect, it } from "vitest";
import { homeFaqs } from "@/data/homeFaqs";
import { servicosFaqs } from "@/data/servicosFaqs";
import { MODALITY_LABELS, obrigadoFaqs } from "@/data/obrigadoContent";
import { homeHead, notFoundHead, obrigadoHead, sobreHead } from "./publicRouteHead";
import { servicosHead } from "./servicosRouteHead";

const BASE = "https://precisodeumtecnico.com";
const routes = [
  { path: "", head: homeHead(), faq: homeFaqs },
  { path: "/servicos", head: servicosHead(), faq: servicosFaqs },
  { path: "/sobre", head: sobreHead(), faq: [] },
  { path: "/obrigado", head: obrigadoHead("coleta"), faq: obrigadoFaqs },
  { path: "/rota-inexistente/sub", head: notFoundHead("/rota-inexistente/sub?origem=privada"), faq: [] },
];

describe("head nativo das rotas públicas", () => {
  for (const { path, head, faq } of routes) {
    it(`metadados únicos e FAQ fiel em ${path || "/"}`, () => {
      expect(head.links).toEqual([{ rel: "canonical", href: BASE + path }]);
      const count = (name: string) => head.meta.filter((m) => m.name === name).length;
      expect(head.meta.filter((m) => "title" in m)).toHaveLength(1);
      expect(count("description")).toBe(1);
      expect(count("robots")).toBe(1);
      expect(head.meta.filter(m => m.property === "og:image")).toHaveLength(1);
      const schemas = head.scripts.map(s => JSON.parse(s.children));
      const faqs = schemas.filter(s => s["@type"] === "FAQPage");
      expect(faqs).toHaveLength(faq.length ? 1 : 0);
      if (faq.length) expect(faqs[0].mainEntity.map((f: { name: string; acceptedAnswer: { text: string } }) => ({
        question: f.name, answer: f.acceptedAnswer.text,
      }))).toEqual(faq);
      expect(schemas.filter(s => s["@type"] === "WebPage")).toHaveLength(1);
      expect(schemas.filter(s => s["@type"] === "Service")).toHaveLength(path === "" ? 1 : 0);
    });
  }

  it("404 sobrescreve indexação do googlebot e nunca usa host/query desconhecido", () => {
    const head = notFoundHead("//external.invalid/404?q=segredo#x");
    expect(head.links[0].href).toBe(BASE + "/external.invalid/404");
    for (const name of ["robots", "googlebot"]) {
      expect(head.meta.filter(m => m.name === name)).toEqual([{ name, content: "noindex, nofollow" }]);
    }
    expect(head.scripts.map(x => JSON.parse(x.children)["@type"])).toEqual(["WebPage"]);
  });

  it("modalidades conhecidas no SSR; desconhecidas e chaves herdadas usam orçamento", () => {
    for (const [key, label] of Object.entries(MODALITY_LABELS)) {
      const description = obrigadoHead(key).meta.find(m => m.name === "description")!.content;
      expect(description).toContain(label.toLowerCase());
    }
    for (const invalid of [null, undefined, "constructor", "toString", ["coleta"], { modalidade: "coleta" }]) {
      expect(obrigadoHead(invalid)).toEqual(obrigadoHead("orcamento"));
    }
  });
});
