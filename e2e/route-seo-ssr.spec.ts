import { expect, test } from "@playwright/test";

const cases = [
  { path: "/assistencia-tecnica-curitiba", canonicalPath: "/assistencia-tecnica-curitiba", title: /Assistência Técnica em Informática em Curitiba/, heading: "Assistência Técnica em Informática em Curitiba" },
  { path: "/status-os", canonicalPath: "/status-os", title: /Status da Ordem de Serviço/, heading: "Status da Ordem de Serviço" },
  { path: "/status-da-ordem-de-servico", canonicalPath: "/status-os", title: /Status da Ordem de Serviço/, heading: "Status da Ordem de Serviço" },
  { path: "/assistente-de-sintomas", canonicalPath: "/assistente-de-sintomas", title: /Assistente de sintomas/, heading: "Assistente de sintomas" },
];

for (const { path, canonicalPath, title, heading } of cases) {
  test(`${path} — metadados únicos sem depender da hidratação`, async ({ page, request }) => {
    const canonical = `https://precisodeumtecnico.com${canonicalPath}`;
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const head = html.match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
    expect(head.match(/<title[^>]*>(.*?)<\/title>/i)?.[1]).toMatch(title);
    expect(head).toMatch(/<link(?=[^>]*rel="canonical")[^>]*>/i);
    expect(head.match(/<link(?=[^>]*rel="canonical")[^>]*>/i)?.[0]).toContain(`href="${canonical}"`);
    expect(head).toMatch(/<meta(?=[^>]*property="og:image")(?=[^>]*content="https:\/\/precisodeumtecnico\.com\/og\/default\.jpg")[^>]*>/i);

    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page).toHaveTitle(title);
    await expect(page.locator('head link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('head meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('head meta[name="twitter:image"]')).toHaveCount(1);
    if (canonicalPath === "/assistencia-tecnica-curitiba") {
      const schemas = head.match(/<script(?=[^>]*type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/gi) ?? [];
      const faq = schemas.filter((tag) => /"@type":"FAQPage"/.test(tag));
      expect(faq, "SSR FAQPage").toHaveLength(1);
      expect(faq[0]).toContain("Quanto custa um orçamento de assistência técnica em Curitiba?");
      // Playwright's text matcher ignores script nodes; inspect their JSON directly.
      await expect.poll(async () => {
        const jsonLd = await page.locator('head script[type="application/ld+json"]').allTextContents();
        return jsonLd.filter((raw) => {
          try {
            return JSON.parse(raw)["@type"] === "FAQPage";
          } catch {
            return false;
          }
        }).length;
      }).toBe(1);
    }
    if (canonicalPath === "/status-os") {
      // Preserve the focused #10 contract without a second metadata owner.
      const image = "https://precisodeumtecnico.com/og/default.jpg";
      const alt = "Status da Ordem de Serviço | Consulta pelo número da OS";
      const social = [
        ["property", "og:image", image],
        ["property", "og:image:width", "1200"],
        ["property", "og:image:height", "630"],
        ["property", "og:image:alt", alt],
        ["name", "twitter:card", "summary_large_image"],
        ["name", "twitter:image", image],
        ["name", "twitter:image:alt", alt],
      ];
      const rawMeta = head.match(/<meta\b[^>]*>/gi) ?? [];
      for (const [attribute, name, value] of social) {
        const matches = rawMeta.filter((tag) => tag.includes(`${attribute}="${name}"`));
        expect(matches, `SSR ${name}`).toHaveLength(1);
        expect(matches[0]).toContain(`content="${value}"`);
        const hydrated = page.locator(`head meta[${attribute}="${name}"]`);
        await expect(hydrated).toHaveCount(1);
        await expect(hydrated).toHaveAttribute("content", value);
      }
      const asset = await request.get(new URL(image).pathname);
      expect(asset.ok()).toBeTruthy();
      expect(asset.headers()["content-type"]).toMatch(/^image\/jpeg/);
      expect((await asset.body()).subarray(0, 2)).toEqual(Buffer.from([0xff, 0xd8]));
    }
  });
}

const cityServiceCases = [
  { path: "/servico-em/curitiba/celulares", heading: "Assistência Técnica Celulares em Curitiba", image: "celulares" },
  { path: "/servico-em/sao-jose-dos-pinhais/notebooks", heading: "Assistência Técnica em Notebooks em São José dos Pinhais", image: "informatica" },
];

function faqCount(tags: string[]) {
  return tags.filter((raw) => {
    try { return JSON.parse(raw)["@type"] === "FAQPage"; }
    catch { return false; }
  }).length;
}

for (const { path, heading, image } of cityServiceCases) {
  test(`${path} — canonical e metadata do catálogo no SSR e na hidratação`, async ({ page, request }) => {
    const canonical = `https://precisodeumtecnico.com${path}`;
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const head = html.match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
    const title = head.match(/<title[^>]*>(.*?)<\/title>/i)?.[1] ?? "";
    expect(title).toContain(heading);
    const canonicals = head.match(/<link(?=[^>]*rel="canonical")[^>]*>/gi) ?? [];
    expect(canonicals).toHaveLength(1);
    expect(canonicals[0]).toContain(`href="${canonical}"`);
    expect(head).toContain('content="index, follow, max-image-preview:large"');
    expect(head).toContain(`content="https://precisodeumtecnico.com/og/${image}.jpg"`);
    const rawFaq = [...head.matchAll(/<script(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1]);
    expect(faqCount(rawFaq)).toBe(1);

    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page).toHaveTitle(title);
    await expect(page.locator('head link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", canonical);
    for (const selector of ['meta[name="description"]', 'meta[property="og:image"]', 'meta[name="twitter:image"]', 'meta[name="robots"]']) {
      await expect(page.locator(`head ${selector}`)).toHaveCount(1);
    }
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", "index, follow, max-image-preview:large");
    await expect.poll(async () => faqCount(await page.locator('head script[type="application/ld+json"]').allTextContents())).toBe(1);
  });
}

for (const path of ["/servico-em/cidade-nao-existe/celulares", "/servico-em/curitiba/servico-nao-existe"]) {
  test(`${path} — 404 SSR, sem indexação nem catálogo fictício`, async ({ page, request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    const html = await response.text();
    const head = html.match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? "";
    expect(head).toContain("Página Não Encontrada");
    expect(head).toMatch(/<meta(?=[^>]*name="robots")(?=[^>]*content="noindex, nofollow")[^>]*>/i);
    expect(head).not.toContain('"@type":"FAQPage"');
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: "Página Não Encontrada" })).toBeVisible();
    await expect(page.locator('head meta[name="robots"]')).toHaveCount(1);
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  });
}
