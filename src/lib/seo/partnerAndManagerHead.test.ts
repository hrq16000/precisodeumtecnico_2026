import { describe, expect, it } from "vitest";
import { getEnabledNationalCities } from "@/data/nationalCities";
import { COMPANY } from "@/data/companyInfo";
import { MANAGER_URL } from "@/data/manager";
import { buildNationalCityHead } from "./nationalCityHead";
import { buildManagerHead, managerFaq } from "./managerHead";

describe("head nacional", () => {
  it.each(getEnabledNationalCities())("mantém canonical, arte, Service e breadcrumbs de $slug sem inventar filial", city => {
    const head = buildNationalCityHead(city.slug)!;
    const url = `${COMPANY.website}/atendimento-nacional/${city.slug}`;
    const schemas = head.scripts.map(s => JSON.parse(s.children));
    expect(head.links.filter(l => l.rel === "canonical")).toEqual([{ rel: "canonical", href: url }]);
    expect(head.meta).toContainEqual({ property: "og:image", content: `${COMPANY.website}/og/cidade/${city.slug}.jpg` });
    expect(head.links).toContainEqual(expect.objectContaining({ rel: "preload", href: `/hero/cidade/${city.slug}-1200.webp`, fetchPriority: "high" }));
    expect(schemas.filter(s => s["@type"] === "BreadcrumbList")).toEqual([expect.objectContaining({
      itemListElement: [
        expect.objectContaining({ position: 1, item: `${COMPANY.website}/` }),
        expect.objectContaining({ position: 2, item: `${COMPANY.website}/atendimento-nacional` }),
        expect.objectContaining({ position: 3, item: url, name: `${city.name} - ${city.state}` }),
      ],
    })]);
    expect(schemas.find(s => s["@type"] === "Service")).toMatchObject({
      areaServed: { "@type": "City", name: city.name, containedInPlace: { name: city.stateName } },
      offers: { price: "99.99", priceCurrency: "BRL", url },
    });
    expect(schemas.filter(s => s["@type"] === "LocalBusiness")).toEqual([]);
    expect(schemas.filter(s => s["@type"] === "FAQPage")).toEqual([]); // FAQ regional owns its own schema.
  });

  it.each(["", "cidade-que-nao-existe-xyz", "constructor", "../sao-paulo"])("não publica head indexável para slug inválido %s", slug => {
    expect(buildNationalCityHead(slug)).toBeUndefined();
  });
});

describe("head gestor", () => {
  it("preserva identidade, breadcrumb e FAQ da mesma fonte que o DOM", () => {
    const head = buildManagerHead();
    const schemas = head.scripts.map(s => JSON.parse(s.children));
    expect(head.links).toEqual([{ rel: "canonical", href: MANAGER_URL }]);
    expect(schemas.filter(s => s["@type"] === "Person")).toHaveLength(1);
    expect(schemas.filter(s => s["@type"] === "Organization")).toHaveLength(1);
    expect(schemas.filter(s => s["@type"] === "BreadcrumbList")).toHaveLength(1);
    expect(schemas.find(s => s["@type"] === "FAQPage").mainEntity.map((s: { name: string; acceptedAnswer: { text: string } }) => ({
      question: s.name,
      answer: s.acceptedAnswer.text,
    }))).toEqual(managerFaq);
  });
});
