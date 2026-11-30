import { expect, test, type Locator } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const counts = new WeakMap<Element, number>();
    const originalAnimate = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      counts.set(this, (counts.get(this) ?? 0) + 1);
      return originalAnimate.call(this, keyframes, options);
    };
    Object.defineProperty(window, "__motionCount", { value: (element: Element) => counts.get(element) ?? 0 });
  });
});

async function expectRunningAnimation(locator: Locator) {
  await expect
    .poll(() => locator.evaluate((element) => (window as typeof window & { __motionCount: (node: Element) => number }).__motionCount(element)))
    .toBeGreaterThan(0);
}

test("revela seções e cartões ao entrar na viewport", async ({ page }) => {
  await page.goto("/");

  const main = page.locator("main");
  await expectRunningAnimation(main);
  const firstSection = main.locator("section").first();
  await expectRunningAnimation(firstSection);
  await expect(firstSection).toHaveCSS("opacity", "1");

  const laterSection = main.locator("section").nth(5);
  await laterSection.scrollIntoViewIfNeeded();
  await expectRunningAnimation(laterSection);
  await expect(laterSection).toHaveCSS("opacity", "1");
});

test("mantém a entrada de movimento na navegação SPA", async ({ page }) => {
  await page.addInitScript(() => {
    const motionWindow = window as typeof window & { __routeAnimations?: number };
    const originalAnimate = Element.prototype.animate;
    motionWindow.__routeAnimations = 0;
    Element.prototype.animate = function (keyframes, options) {
      if (this.tagName === "MAIN") {
        motionWindow.__routeAnimations = (motionWindow.__routeAnimations ?? 0) + 1;
      }
      return originalAnimate.call(this, keyframes, options);
    };
  });
  await page.goto("/");
  await expect
    .poll(() => page.evaluate(() => (window as typeof window & { __routeAnimations?: number }).__routeAnimations ?? 0))
    .toBe(1);
  await page.getByRole("link", { name: "Preços", exact: true }).first().click();

  await expect(page).toHaveURL(/\/precos$/);
  await expect
    .poll(() => page.evaluate(() => (window as typeof window & { __routeAnimations?: number }).__routeAnimations ?? 0))
    .toBeGreaterThanOrEqual(2);
  await expect(page.locator("main section").first()).toHaveCSS("opacity", "1");
});

test("observa seções adicionadas depois da hidratação", async ({ page }) => {
  await page.goto("/precos");
  await expectRunningAnimation(page.locator("main"));
  await page.evaluate(() => {
    const section = document.createElement("section");
    section.id = "motion-dynamic-probe";
    section.textContent = "Conteúdo dinâmico";
    document.querySelector("main")?.append(section);
  });

  const dynamicSection = page.locator("#motion-dynamic-probe");
  await dynamicSection.scrollIntoViewIfNeeded();
  await expectRunningAnimation(dynamicSection);
  await expect(dynamicSection).toHaveCSS("opacity", "1");
});

test("redução de movimento deixa todo o conteúdo visível sem animação", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const main = page.locator("main");
  await expect(main.locator("section").first()).toBeVisible();
  const animatedElements = await page.locator("main, main section, footer").evaluateAll((elements) =>
    elements.filter((element) => element.getAnimations().length > 0).length,
  );
  expect(animatedElements).toBe(0);

  for (const element of await main.locator("section").all()) {
    await expect(element).toHaveCSS("opacity", "1");
    await expect(element).toHaveCSS("animation-duration", "1e-05s");
  }
});
