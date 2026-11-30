import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "./serializeJsonLd";

describe("serializeJsonLd", () => {
  it("mantém o conteúdo exato de schema após parse", () => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [{ "@type": "Question", name: "Qual o preço?",
        acceptedAnswer: { "@type": "Answer", text: "R$ 99,99 — depende do diagnóstico." } }],
    };
    expect(JSON.parse(serializeJsonLd(schema))).toEqual(schema);
  });
  it("não permite fechar o script nem inserir markup", () => {
    const schema = { "@type": "Thing", description: "</script><script>bad()</script><!--" };
    const json = serializeJsonLd(schema);
    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual(schema);
  });
});
