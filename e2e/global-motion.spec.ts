import { expect, test, type Locator, type Page } from "@playwright/test";

type MotionRecord = { duration: number; from: string; to: string };
type MotionWindow = Window & { __motionHistory?: WeakMap<Element, MotionRecord[]> };

// Observe the real Web Animations API at invocation time. A 460/680ms animation
// can legitimately finish before page.goto or the first Playwright poll.
async function observeMotion(page: Page) {
  await page.addInitScript(() => {
    const history = new WeakMap<Element, MotionRecord[]>();
    (window as MotionWindow).__motionHistory = history;
    const original = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      const animation = original.call(this, keyframes, options);
      const effect = animation.effect;
      if (effect instanceof KeyframeEffect && animation.playState !== "idle") {
        const frames = effect.getKeyframes();
        const duration = effect.getComputedTiming().duration;
        if (typeof duration === "number") {
          const records = history.get(this) ?? [];
          records.push({ duration, from: String(frames[0]?.opacity ?? ""), to: String(frames.at(-1)?.opacity ?? "") });
          history.set(this, records);
        }
      }
      return animation;
    };
  });
}

async function expectReveal(locator: Locator, duration: number) {
  await expect.poll(() => locator.evaluate((element, expectedDuration) =>
    ((window as MotionWindow).__motionHistory?.get(element) ?? []).some(
      (record) => record.duration === expectedDuration && record.from === "0" && record.to === "1",
    ), duration),
  ).toBe(true);
  await expect(locator).toHaveCSS("opacity", "1");
}

test("revela seções e cartões ao entrar na viewport", async ({ page }) => {
  await observeMotion(page);
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");

  const main = page.locator("main");
  const firstSection = main.locator("section").first();
  await expect(page.locator("body")).toHaveAttribute("data-wa-audit-ready", "true");
  // SSR's first screen must stay visible through hydration. Scroll reveals
  // remain mandatory; do not accept a fade-to-zero of existing content.
  for (const element of [main, firstSection]) {
    await expect(element).toHaveCSS("opacity", "1");
    expect(await element.evaluate((node) =>
      ((window as MotionWindow).__motionHistory?.get(node) ?? [])
        .filter((record) => record.from === "0" && record.to === "1").length,
    )).toBe(0);
  }

  const laterSection = main.locator("section").nth(5);
  await laterSection.scrollIntoViewIfNeeded();
  await expectReveal(laterSection, 680);
});

test("mantém a entrada de movimento na navegação SPA e o retorno seguro à Home", async ({ page }) => {
  await page.addInitScript(() => {
    const motionWindow = window as typeof window & {
      __routeAnimations?: number;
      __routeAnimationDurations?: number[];
    };
    const originalAnimate = Element.prototype.animate;
    motionWindow.__routeAnimations = 0;
    motionWindow.__routeAnimationDurations = [];
    Element.prototype.animate = function (keyframes, options) {
      if (this.tagName === "MAIN") {
        motionWindow.__routeAnimations = (motionWindow.__routeAnimations ?? 0) + 1;
        const duration = typeof options === "number" ? options : options?.duration;
        if (typeof duration === "number") motionWindow.__routeAnimationDurations?.push(duration);
      }
      return originalAnimate.call(this, keyframes, options);
    };
  });
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");
  await expect(page.locator("body")).toHaveAttribute("data-wa-audit-ready", "true");
  expect(await page.evaluate(() => (window as typeof window & { __routeAnimations?: number }).__routeAnimations ?? 0)).toBe(0);
  await page.getByRole("link", { name: "Preços", exact: true }).first().click();

  await expect(page).toHaveURL(/\\/precos$/);
  await expect.poll(() => page.evaluate(() =>
    (window as typeof window & { __routeAnimations?: number }).__routeAnimations ?? 0,
  )).toBe(1);
  await expect(page.locator("main section").first()).toHaveCSS("opacity", "1");
  expect(await page.evaluate(() =>
    (window as typeof window & { __routeAnimationDurations?: number[] }).__routeAnimationDurations,
  )).toEqual([460]);

  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(page.locator("[data-cinema-hero] h1")).toBeVisible();
  await expect(page.locator("main")).toHaveCSS("opacity", "1");
  expect(await page.evaluate(() =>
    (window as typeof window & { __routeAnimations?: number }).__routeAnimations,
  )).toBe(1);
});

test("observa seções adicionadas depois da hidratação", async ({ page }) => {
  await observeMotion(page);
  await page.goto("/precos");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");
  await expect(page.locator("body")).toHaveAttribute("data-wa-audit-ready", "true");
  await page.evaluate(() => {
    const section = document.createElement("section");
    section.id = "motion-dynamic-probe";
    section.textContent = "Conteúdo dinâmico";
    const card = document.createElement("div");
    card.id = "motion-card-probe";
    card.className = "motion-card";
    card.textContent = "Cartão dinâmico";
    section.append(card);
    document.querySelector("main")?.append(section);
  });

  const dynamicSection = page.locator("#motion-dynamic-probe");
  await dynamicSection.scrollIntoViewIfNeeded();
  await expectReveal(dynamicSection, 680);
  await expectReveal(page.locator("#motion-card-probe"), 680);
});

test("redução de movimento deixa todo o conteúdo visível sem animação", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await observeMotion(page);
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");

  const main = page.locator("main");
  await expect(main.locator("section").first()).toBeVisible();
  await expect(page.locator("body")).toHaveAttribute("data-wa-audit-ready", "true");
  const historicReveals = await page.locator("main, main section, footer").evaluateAll((elements) =>
    elements.reduce((total, element) => total + ((window as MotionWindow).__motionHistory?.get(element) ?? [])
      .filter((record) => record.from === "0" && record.to === "1").length, 0),
  );
  expect(historicReveals).toBe(0);
  // Transições CSS de 0,01ms podem ser observadas durante um frame; aguarde
  // o estado final exato sem tolerar animação persistente ou reveals WAAPI.
  await expect.poll(() => page.locator("main, main section, footer").evaluateAll((elements) =>
    elements.filter((element) => element.getAnimations().length > 0).length,
  )).toBe(0);

  for (const element of await main.locator("section").all()) {
    await expect(element).toHaveCSS("opacity", "1");
    await expect(element).toHaveCSS("animation-duration", "1e-05s");
  }
});
