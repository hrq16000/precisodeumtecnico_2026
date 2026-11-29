import { expect, type Page } from "@playwright/test";

/** Wait for the existing post-hydration route effect before using SSR controls. */
export async function openOsStatus(page: Page, path = "/status-os") {
  await page.addInitScript(() => {
    sessionStorage.setItem("user_location_prompted_v2", "1");
    const state = window as typeof window & { __osStatusReady?: boolean };
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      if (this.tagName === "MAIN") state.__osStatusReady = true;
      return animate.call(this, keyframes, options);
    };
  });
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await expect.poll(() => page.evaluate(() =>
    (window as typeof window & { __osStatusReady?: boolean }).__osStatusReady === true,
  )).toBe(true);
}