import { expect, test } from "@playwright/test";

test("home: cena 3D, motion scroll e profundidade dos cards no desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // The location prompt is tested independently; it can lock root scroll.
  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");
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
  const stage = hero.locator(".cinema-stage");
  await expect(stage).toHaveCSS("animation-name", "cinema-scroll-camera");
  const scale = () => progress.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).a);
  const camera = () => stage.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).f);
  const scrollY = () => page.evaluate(() => window.scrollY);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(scrollY).toBe(0);
  await expect.poll(camera).toBe(0);
  const before = await scale();
  const cameraBefore = await camera();

  // Sample within the hero's actual exit range, not a fixed page offset.
  const target = await hero.evaluate((e) => {
    const rect = e.getBoundingClientRect();
    return Math.ceil(window.scrollY + rect.top + Math.min(rect.height / 2, 450));
  });
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), target);
  await expect.poll(scrollY).toBeGreaterThanOrEqual(target - 1);
  await expect.poll(scale).toBeGreaterThan(before);
  await expect.poll(camera).toBeGreaterThan(cameraBefore);

  const card = page.locator("#servicos [data-cinema-card]").first();
  await card.scrollIntoViewIfNeeded();
  // Let the existing one-shot reveal finish before testing the hover transform.
  await expect.poll(() => card.evaluate(e => e.getAnimations().filter(a => a instanceof Animation && !(a instanceof CSSAnimation)).length)).toBe(0);
  await card.hover();
  const imageMotion = card.locator(".relative.h-40 > div").first();
  // Tailwind 4 applies scale-* through the individual CSS scale property.
  await expect
    .poll(() => imageMotion.evaluate((e) => getComputedStyle(e).scale))
    .toMatch(/^(1\.05|105%)$/);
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
      await expect(page.locator("[data-cinema-entry=headline]")).toHaveCSS("animation-name", "none");
      await expect(page.locator("[data-cinema-stat]").first()).toHaveCSS("animation-name", "none");
      await expect(page.locator("[data-cinema-cta]")).toHaveCSS("opacity", "1");
      expect(await page.locator("[data-cinema-cta]").evaluate(e => getComputedStyle(e, "::before").animationName)).toBe("none");
      const card = page.locator("#servicos [data-cinema-card]").first();
      await card.scrollIntoViewIfNeeded();
      await expect(card).toHaveCSS("transform", "none");
      await expect(card.locator(".relative.h-40 > div").first()).toHaveCSS("scale", "none");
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


for (const [width, padding, iconWidth, fontSize] of [
  [390, "12px", "28px", "20px"],
  [768, "20px", "40px", "24px"],
  [1440, "20px", "40px", "24px"],
] as const) {
  test(`home: estatísticas compactas e CTAs preservados em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
    await page.goto("/");

    const hero = page.locator("[data-cinema-hero]");
    const firstStatCard = hero.locator("[data-cinema-card]").first();
    await expect
      .poll(() => firstStatCard.evaluate((e) => getComputedStyle(e).paddingTop))
      .toBe(padding);
    await expect
      .poll(() => firstStatCard.locator("svg").first().evaluate((e) => getComputedStyle(e).width))
      .toBe(iconWidth);
    await expect
      .poll(() => firstStatCard.locator("[data-cinema-stat]").evaluate((e) => getComputedStyle(e).fontSize))
      .toBe(fontSize);

    await expect(hero.getByText("Prazo: a partir de 3 dias úteis", { exact: true })).toBeVisible();
    await expect(hero.getByText("Atendimento presencial: 08h às 22h", { exact: true })).toBeVisible();
    const heroCta = hero.locator("[data-cinema-cta]");
    await expect(heroCta).toHaveAttribute("data-wa-source", "hero");
    await expect(heroCta).toHaveAttribute("data-service", "assistência técnica");
    await expect(heroCta).toHaveAttribute("data-cta-label", "hero_whatsapp");
    await expect(heroCta).toHaveAttribute("aria-label", "Solicitar atendimento pelo WhatsApp (hero)");

    await expect(page.locator('[data-social-proof] [data-wa-source="social-proof"]')).toHaveCount(0);
    await expect(page.locator("#servicos .container-custom")).toHaveCount(1);
    const service = page.locator("#servicos [data-cinema-service]").first();
    await expect(service).toHaveClass(/motion-card/);
    await expect(service.locator(".relative.h-40 > div").first()).toHaveClass(/motion-safe:group-hover:scale-105/);
    const iconChip = service.locator(".absolute.top-3.left-3");
    await expect(iconChip).toHaveClass(/bg-background\/90/);
    await expect(iconChip).toHaveClass(/text-blue-600/);
  });
}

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


test("home premium: hero visível, shimmer finito, cascata de cards e foco", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    // Motion QA is independent of the intentional five-second location prompt.
    sessionStorage.setItem("user_location_prompted_v2", "1");
    const original = Element.prototype.animate;
    Element.prototype.animate = function (frames, options) {
      const animation = original.call(this, frames, options);
      if ((this.hasAttribute("data-cinema-card") || this.hasAttribute("data-motion-stagger")) && animation.effect instanceof KeyframeEffect) {
        this.setAttribute("data-test-reveal-delay", String(animation.effect.getTiming().delay));
      }
      return animation;
    };
  });
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");
  const hero = page.locator("[data-cinema-hero]");
  const headline = hero.locator("[data-cinema-entry=headline]");
  const copy = hero.locator("[data-cinema-entry=copy]");
  const cta = hero.locator("[data-cinema-cta]");
  await expect(headline).toHaveCSS("opacity", "1");
  await expect(headline).toHaveCSS("animation-delay", "0.065s");
  await expect(copy).toHaveCSS("animation-delay", "0.13s");
  expect(await cta.evaluate(e => {
    const style = getComputedStyle(e, "::before");
    return [style.animationName, style.animationIterationCount, style.pointerEvents];
  })).toEqual(["cinema-cta-glint", "1", "none"]);
  await expect(hero.locator("[data-cinema-stat]")).toHaveCount(4);
  await expect(hero.locator("[data-cinema-stat]").first()).toHaveText("24h");
  await cta.focus();
  await expect(cta).toBeFocused();
  expect(await cta.evaluate(e => getComputedStyle(e, "::before").animationName)).toBe("none");
  await expect(headline).toHaveCSS("animation-name", "none");
  await cta.blur();

  const services = page.locator("#servicos [data-motion-stagger]");
  await expect(services.locator(":scope > [data-cinema-service]")).toHaveCount(8);
  const cards = services.locator(":scope > [data-cinema-service]");
  await cards.first().scrollIntoViewIfNeeded();
  await expect(cards.nth(0)).toHaveAttribute("data-test-reveal-delay", "0");
  await expect(cards.nth(1)).toHaveAttribute("data-test-reveal-delay", "45");
  await expect(cards.nth(2)).toHaveAttribute("data-test-reveal-delay", "90");
  await expect(services).not.toHaveAttribute("data-test-reveal-delay", /.+/);

  const benefits = page.locator("[data-cinema-benefit]");
  await expect(benefits).toHaveCount(6);
  await benefits.first().scrollIntoViewIfNeeded();
  await expect(benefits.nth(1)).toHaveAttribute("data-test-reveal-delay", "60");
  await expect.poll(() => benefits.first().evaluate(e => e.getAnimations().filter(a => !(a instanceof CSSAnimation)).length)).toBe(0);
  await benefits.first().hover();
  await expect.poll(() => benefits.first().evaluate(e => getComputedStyle(e, "::before").opacity)).toBe("1");
  await expect.poll(() => benefits.first().locator("[data-cinema-icon]").evaluate(e => getComputedStyle(e).transform)).not.toBe("none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(headline).toHaveCSS("animation-name", "none");
  await expect(benefits.first().locator("[data-cinema-icon]")).toHaveCSS("transform", "none");
  await expect(hero.locator("[data-cinema-stat]").first()).toHaveText("24h");
});


test("home premium: toque mobile sem deslocar o CTA ou criar overflow", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "no-preference" });
  try {
    const page = await context.newPage();
    await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
    await page.goto("/");
    await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");
    const cta = page.locator("[data-cinema-cta]");
    await expect(cta).toBeInViewport({ ratio: 1 });
    await expect(cta).toHaveCSS("transform", "none");
    // Playwright actionability check only: no submission, navigation or tracking.
    await cta.click({ trial: true });
    await expect(page.locator("[data-cinema-entry=headline]")).toHaveCSS("opacity", "1");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const icon = page.locator("[data-cinema-icon]").first();
    await icon.scrollIntoViewIfNeeded();
    await expect(icon).toHaveCSS("transform", "none");
  } finally {
    await context.close();
  }
});


test("home: descoberta e FAQ respondem sem deslocar o alvo; marcas legíveis", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");

  const symptoms = page.locator("[data-cinema-symptom-card]");
  await expect(symptoms).toHaveCount(6);
  const first = symptoms.first();
  await expect(first).toHaveAttribute("href", "/upgrade-ssd-curitiba");
  await first.scrollIntoViewIfNeeded();
  await first.hover();
  await expect(first).toHaveCSS("transform", "none");
  const arrow = first.locator("[data-cinema-symptom-arrow]");
  await expect.poll(() => arrow.evaluate(e => getComputedStyle(e).transform)).not.toBe("none");
  await first.focus();
  await page.keyboard.press("Tab");
  await expect(symptoms.nth(1)).toBeFocused();
  await expect(symptoms.nth(1)).toHaveCSS("outline-style", "solid");

  const brands = page.locator("[data-cinema-brand-grid]");
  await expect(brands.locator(":scope > div")).toHaveCount(18);
  await expect(brands.getByText("Dell", { exact: true })).toBeVisible();
  if (await page.evaluate(() => CSS.supports("animation-timeline", "view()"))) {
    expect(await brands.evaluate(e => getComputedStyle(e, "::before").animationName)).toBe("cinema-brand-line");
  }

  const faq = page.locator("[data-cinema-faq]");
  const question = faq.locator("[data-faq-question]").first();
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(faq.locator("[data-faq-item][data-state=open] [data-faq-answer]")).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(arrow).toHaveCSS("transform", "none");
  expect(await brands.evaluate(e => getComputedStyle(e, "::before").animationName)).toBe("none");
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Space");
  await expect(question).toHaveAttribute("aria-expanded", "false");
});
