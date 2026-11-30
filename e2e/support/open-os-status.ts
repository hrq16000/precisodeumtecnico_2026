import { expect, type Page } from "@playwright/test";

/** Wait for the real interactive state, independently of animation or reduced motion. */
export async function openOsStatus(page: Page, path = "/status-os") {
  await page.addInitScript(() => {
    sessionStorage.setItem("user_location_prompted_v2", "1");
  });
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await expect(page.locator("#os-input")).toBeEnabled();
  await expect(page.locator("#os-consent")).toBeEnabled();
  await expect(page.getByRole("button", { name: "Consultar", exact: true })).toBeEnabled();
}
