import { expect, test } from "@playwright/test";

test("home: cena 3D, motion scroll e profundidade dos cards no desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const hero = page.locator("[data-cinema-hero]");
  await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(hero.locator(".cinema-ring")).toHaveCount(3);
  await expect(hero.locator(".cinema-plane")).toHaveCSS("transform-style", "preserve-3d");
  await expect(hero.locator(".cinema-scene")).toHaveCSS("pointer-events", "none");
  await expect(hero.locator(".cinema-scene")).toHaveAttribute("aria-hidden", "true");
  await expect(hero.locator("[data-wa-source=hero]")).toBeVisible();

  const progress = page.locator("[data-cinema-progress]");
  await expect(progress).toHaveAttribute("aria-hidden", "true");
  await expect(progress).toHaveCSS("pointer-events", "none");
  const scale = () => progress.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).a);
  const camera = () => hero.locator(".cinema-stage").evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).f);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  const before = await scale();
  const cameraBefore = await camera();
  await page.evaluate(() => window.scrollTo({ top: 450, behavior: "instant" }));
  await expect.poll(scale).toBeGreaterThan(before);
  await expect.poll(camera).toBeGreaterThan(cameraBefore);

  const card = page.locator("#servicos [data-cinema-card]").first();
  await card.scrollIntoViewIfNeeded();
  // Let the existing one-shot reveal finish before testing the hover transform.
  await expect.poll(() => card.evaluate(e => e.getAnimations().filter(a => a instanceof Animation && !(a instanceof CSSAnimation)).length)).toBe(0);
  await card.hover();
  await expect.poll(() => card.evaluate(e => getComputedStyle(e).transform)).toContain("matrix3d");
  await expect.poll(() => card.evaluate(e => getComputedStyle(e, "::after").animationName)).toBe("cinema-card-light");
  await card.focus();
  await expect(card).toBeFocused();
  await expect(card).toHaveCSS("transform", "none");
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

for (const width of [390, 768]) {
  test(`home: ${width}px sem overflow, CTA visível e redução de movimento`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    try {
      await page.goto("/");
      await expect(page.locator("[data-cinema-hero] h1")).toBeVisible();
      await expect(page.locator("[data-wa-source=hero]")).toBeVisible();
      await expect(page.locator("[data-cinema-progress]")).toBeHidden();
      await expect(page.locator(".cinema-plane")).toHaveCSS("animation-name", "none");
      await expect(page.locator(".cinema-stage")).toHaveCSS("animation-name", "none");
      const card = page.locator("#servicos [data-cinema-card]").first();
      await card.scrollIntoViewIfNeeded();
      await expect(card).toHaveCSS("transform", "none");
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    } finally {
      await context.close();
    }
  });
}

test("scroll nas páginas de serviço e preço usa o mesmo layout; preferência dinâmica desativa cinema", async ({ page }) => {
  for (const path of ["/assistencia-tecnica-curitiba", "/precos"]) {
    await page.goto(path);
    await expect(page.locator("[data-cinematic-layout] h1")).toBeVisible();
    await expect(page.locator("[data-cinema-progress]")).toHaveCSS("display", "block");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("[data-cinema-progress]")).toBeHidden();
    await expect(page.locator("main")).toHaveCSS("opacity", "1");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
});

test.describe("SSR sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("página de serviço mantém galeria legível sem JavaScript", async ({ page }) => {
    await page.goto("/assistencia-tecnica");
    const band = page.getByTestId("public-photo-band");
    await expect(band).toBeVisible();
    const picture = band.locator("picture[data-cinema-photo]").first();
    await picture.scrollIntoViewIfNeeded();
    await expect(picture.locator("img[data-cinema-photo-image]")).toBeVisible();
  });

  test("home preserva conteúdo e links antes da hidratação", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-cinema-hero] h1")).toBeVisible();
    const cta = page.locator("[data-wa-source=hero]");
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", /.+/);
    const services = page.locator("#servicos");
    await expect(services).toBeVisible();
    await expect(services.locator("h2")).toBeVisible();
    await expect(services.locator("[data-cinema-card]").first()).toBeVisible();
    expect(await services.evaluate((e) => {
      for (let node: Element | null = e; node; node = node.parentElement) {
        if (Number(getComputedStyle(node).opacity) === 0) return false;
      }
      return true;
    })).toBe(true);
  });
});


test("galeria de referências usa movimento de câmera sem ocultar imagens", async ({ page }) => {
  await page.goto("/assistencia-tecnica");
  const band = page.getByTestId("public-photo-band");
  await expect(band).toBeVisible();
  const picture = band.locator("picture[data-cinema-photo]").first();
  await picture.scrollIntoViewIfNeeded();
  const image = picture.locator("img[data-cinema-photo-image]");
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute("alt", /.+/);

  const supportsViewTimeline = await page.evaluate(() => CSS.supports("animation-timeline", "view()"));
  if (supportsViewTimeline) await expect(image).toHaveCSS("animation-name", "cinema-photo-arrival");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(image).toHaveCSS("animation-name", "none");
  await expect(image).toBeVisible();
});
