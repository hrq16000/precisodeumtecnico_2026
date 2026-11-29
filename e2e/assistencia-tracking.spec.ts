import { test, expect } from "@playwright/test";
import { mockTriageOpening } from "./utils/triage";

const UTM_URL =
  "/assistencia-tecnica?utm_source=google&utm_medium=cpc&utm_campaign=assist_br&utm_term=ps5&utm_content=hero&gclid=TESTBRGCLID";

test("LP nacional: CTAs canônicos, evento único e canal pago sem identificadores", async ({ page }) => {
  await mockTriageOpening(page);
  await page.addInitScript(() => {
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
    localStorage.setItem("pdt_cookie_consent_v1", "denied");
  });
  await page.goto(UTM_URL);
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true");
  const anchors = page.locator('main a[href*="wa.me"]');
  expect(await anchors.count()).toBeGreaterThanOrEqual(1);
  for (const anchor of await anchors.all()) {
    await expect(anchor).toHaveAttribute("data-wa-source", /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    await expect(anchor).toHaveAttribute("data-service", /\S/);
    await expect(anchor).toHaveAttribute("aria-label", /\S/);
  }

  const hero = page.locator('a[data-wa-source="landing-brasil"]').first();
  await hero.click();
  await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => (window.dataLayer ?? []).filter((e) => e.event === "whatsapp_click")))
    .toEqual([expect.objectContaining({ event: "whatsapp_click", source: "landing-brasil", traffic_channel: "google_ads" })]);
  const events = await page.evaluate(() => (window.dataLayer ?? []).filter((e) => e.event === "whatsapp_click"));
  const allowed = new Set(["event", "source", "service", "city", "bairro", "has_full_address", "source_component", "device_category", "traffic_channel"]);
  expect(Object.keys(events[0]).filter((key) => !allowed.has(key))).toEqual([]);
  expect(JSON.stringify(events)).not.toMatch(/TESTBRGCLID|utm_|wa\.me\//);
});
