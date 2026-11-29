import { test, expect } from "@playwright/test";

const IMAGE = "https://precisodeumtecnico.com/og/default.jpg";
const ROUTES = ["/status-os", "/status-da-ordem-de-servico"];
const tags = [
  ['meta[property="og:image"]', IMAGE],
  ['meta[property="og:image:width"]', "1200"],
  ['meta[property="og:image:height"]', "630"],
  ['meta[property="og:image:alt"]', "Status da Ordem de Serviço | Preciso de Um Técnico"],
  ['meta[name="twitter:image"]', IMAGE],
  ['meta[name="twitter:image:alt"]', "Status da Ordem de Serviço | Preciso de Um Técnico"],
  ['meta[name="twitter:card"]', "summary_large_image"],
] as const;

for (const route of ROUTES) {
  test(`prévia social SSR e hidratação sem duplicidade — ${route}`, async ({ browser, page, request, baseURL }) => {
    const crawler = await browser.newContext({ javaScriptEnabled: false, baseURL });
    try {
      const staticPage = await crawler.newPage();
      await staticPage.goto(route, { waitUntil: "domcontentloaded" });
      await expect(staticPage.locator('head link[rel="canonical"]')).toHaveAttribute("href", "https://precisodeumtecnico.com/status-os");
      for (const [selector, content] of tags) {
        const meta = staticPage.locator(`head ${selector}`);
        await expect(meta).toHaveCount(1);
        await expect(meta).toHaveAttribute("content", content);
      }
    } finally {
      await crawler.close();
    }
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", "https://precisodeumtecnico.com/status-os");
    for (const [selector, content] of tags) {
      const meta = page.locator(`head ${selector}`);
      await expect(meta).toHaveCount(1);
      await expect(meta).toHaveAttribute("content", content);
    }
    const image = await request.get(new URL(IMAGE).pathname);
    expect(image.ok()).toBeTruthy();
    expect(image.headers()["content-type"]).toMatch(/^image\/jpeg/);
    expect((await image.body()).subarray(0, 2)).toEqual(Buffer.from([0xff, 0xd8]));
  });
}
