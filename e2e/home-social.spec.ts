import { test, expect } from "@playwright/test";

const IMAGE = "https://precisodeumtecnico.com/og/default.jpg";
const CANONICAL = "https://precisodeumtecnico.com";
const tags = [
  ['meta[property="og:image"]', IMAGE],
  ['meta[property="og:image:width"]', "1200"],
  ['meta[property="og:image:height"]', "630"],
  ['meta[property="og:image:alt"]', "Preciso de Um Técnico — Assistência Técnica em Curitiba"],
  ['meta[property="og:url"]', CANONICAL],
  ['meta[name="twitter:image"]', IMAGE],
  ['meta[name="twitter:image:alt"]', "Preciso de Um Técnico — Assistência Técnica em Curitiba"],
  ['meta[name="twitter:card"]', "summary_large_image"],
] as const;

test("home entrega metadados sociais no SSR e sem duplicidade após hidratação", async ({ browser, page, request, baseURL }) => {
  const crawler = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const staticPage = await crawler.newPage();
    await staticPage.goto("/", { waitUntil: "domcontentloaded" });
    for (const [selector, content] of tags) {
      const meta = staticPage.locator(\`head \${selector}\`);
      await expect(meta).toHaveCount(1);
      await expect(meta).toHaveAttribute("content", content);
    }
    await expect(staticPage.locator('head link[rel="canonical"]')).toHaveAttribute("href", CANONICAL);
  } finally {
    await crawler.close();
  }

  await page.goto("/", { waitUntil: "networkidle" });
  for (const [selector, content] of tags) {
    const meta = page.locator(\`head \${selector}\`);
    await expect(meta).toHaveCount(1);
    await expect(meta).toHaveAttribute("content", content);
  }
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", CANONICAL);
  const image = await request.get(new URL(IMAGE).pathname);
  expect(image.ok()).toBeTruthy();
  expect(image.headers()["content-type"]).toMatch(/^image\/jpeg/);
  expect((await image.body()).subarray(0, 2)).toEqual(Buffer.from([0xff, 0xd8]));
});
