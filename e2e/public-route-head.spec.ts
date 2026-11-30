import { test, expect } from "@playwright/test";

const BASE = "https://precisodeumtecnico.com";
const routes = [
  { path: "/", canonical: BASE, status: 200, faq: true },
  { path: "/servicos", canonical: BASE + "/servicos", status: 200, faq: true },
  { path: "/sobre", canonical: BASE + "/sobre", status: 200, faq: false },
  { path: "/obrigado?modalidade=coleta&origem=triagem", canonical: BASE + "/obrigado", status: 200, faq: true },
  { path: "/rota-que-nao-existe/ssr?origem=teste", canonical: BASE + "/rota-que-nao-existe/ssr", status: 404, faq: false },
];

test("home, hubs, obrigado e 404: head no HTML cru, sem JavaScript", async ({ request }) => {
  for (const { path, canonical, status, faq } of routes) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(status);
    const html = await response.text();
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
    expect([...head.matchAll(/<title>/gi)], path).toHaveLength(1);
    for (const name of ["description", "robots", "googlebot", "twitter:card"]) {
      expect([...head.matchAll(new RegExp(`<meta\\b[^>]*\\bname="${name}"[^>]*>`, "gi"))], path + name).toHaveLength(1);
    }
    const links = [...head.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/gi)];
    expect(links, path).toHaveLength(1);
    expect(links[0][0], path).toContain(`href="${canonical}"`);
    expect([...head.matchAll(/<meta\b[^>]*\bproperty="og:image"[^>]*>/gi)], path).toHaveLength(1);
    const schemas = [...head.matchAll(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)]
      .flatMap(match => JSON.parse(match[1]));
    expect(schemas.filter(s => s["@type"] === "FAQPage"), path).toHaveLength(faq ? 1 : 0);
    expect(schemas.filter(s => s["@type"] === "WebPage"), path).toHaveLength(1);
    expect(schemas.filter(s => s["@type"] === "Service"), path).toHaveLength(path === "/" ? 1 : 0);
    if (status === 404) {
      for (const name of ["robots", "googlebot"]) {
        expect(head.match(new RegExp(`<meta\\b[^>]*\\bname="${name}"[^>]*>`, "i"))?.[0]).toContain('content="noindex, nofollow"');
      }
    }
  }
});

test("fontes locais críticas são descobertas no head SSR sem duplicidade", async ({ request }) => {
  for (const path of ["/", "/assistencia-tecnica", "/servicos/reparo-smart-tv-curitiba"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
    const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]);
    for (const font of ["/fonts/inter-latin.woff2", "/fonts/plus-jakarta-sans-latin.woff2"]) {
      const preloads = links.filter(link => link.includes('rel="preload"') && link.includes(`href="${font}"`));
      expect(preloads, path + font).toHaveLength(1);
      expect(preloads[0]).toContain('as="font"');
      expect(preloads[0]).toContain('type="font/woff2"');
      expect(preloads[0]).toMatch(/\bcrossorigin="anonymous"/i);
    }
  }
});
