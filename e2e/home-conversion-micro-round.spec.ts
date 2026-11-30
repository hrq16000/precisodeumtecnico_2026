import { expect, test } from "@playwright/test";
import { COMMERCIAL, PRICING } from "../src/data/pricingPolicy";
import { suppressLocationPrompt } from "./utils/triage";

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 900 },
  { name: "desktop", width: 1440, height: 900 },
];

for (const viewport of VIEWPORTS) {
  test(`jornada e faixa de preços da Home sem overflow — ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await suppressLocationPrompt(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const quickQuote = page
      .getByRole("heading", { name: /Solicite um Orçamento Rápido/ })
      .locator("xpath=ancestor::section[1]");
    const ordered = [
      page.locator("[data-cinema-hero]"),
      page.locator("[data-social-proof]"),
      page.locator("[data-home-symptoms]"),
      page.locator("#quiz-title"),
      page.locator("#servicos"),
      page.locator("[data-price-starting-band]"),
      page.locator("[data-cinema-search-panel]"),
      quickQuote,
      page.locator("[data-home-benefits]"),
    ];

    const positions: number[] = [];
    for (const locator of ordered) {
      await expect(locator).toBeVisible();
      positions.push(
        await locator.evaluate((element) => element.getBoundingClientRect().top + window.scrollY),
      );
    }
    for (let i = 0; i < positions.length - 1; i += 1) {
      expect(positions[i], `ordem da Home: etapa ${i + 1} antes da ${i + 2}`).toBeLessThan(positions[i + 1]);
    }

    const band = page.locator("[data-price-starting-band]");
    await expect(band).toContainText(PRICING.technicalVisit.startingPriceLabel);
    await expect(band).toContainText(PRICING.pickupDelivery.priceLabel);
    await expect(band).toContainText(COMMERCIAL.installments);
    await expect(band.getByRole("link", { name: "Ver condições completas" })).toHaveAttribute("href", "/precos-e-politicas");
    const direction = await band.locator("[data-home-price-band-content]").evaluate((element) => getComputedStyle(element).flexDirection);
    expect(direction).toBe(viewport.width >= 1024 ? "row" : "column");

    const heroPriceLink = page.locator('[data-cinema-hero] a[href="/precos-e-politicas"]');
    await expect(heroPriceLink).toHaveText("Ver preços e condições");
    await expect(page.locator("[data-cinema-hero] a[data-cinema-cta]")).toHaveCount(1);
    await expect(page.locator('section[aria-label="Sinais de confiança"]')).toHaveCount(0);

    const benefits = page.locator("[data-home-benefits]");
    await expect(benefits.locator("[data-cinema-benefit]")).toHaveCount(6);
    await expect(benefits).toContainText("Maior Rede do Brasil");
    await expect(benefits).toContainText("Rede de prestadores parceiros para atendimento em Curitiba, região metropolitana e nacional");
    await expect(benefits).toContainText("O.S. rastreável");
    if (viewport.width === 390) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
      const heroCta = await page.locator("[data-cinema-cta]").boundingBox();
      expect(heroCta).not.toBeNull();
      expect(heroCta!.y).toBeGreaterThanOrEqual(0);
      expect(heroCta!.y + heroCta!.height).toBeLessThanOrEqual(viewport.height);
    }

    const orderStatusLink = benefits.locator('a[href="/consultar-os"]');
    await expect(orderStatusLink).toBeVisible();
    await orderStatusLink.focus();
    await expect(orderStatusLink).toBeFocused();
    await expect
      .poll(() =>
        orderStatusLink.evaluate((element) => getComputedStyle(element).boxShadow),
      )
      .not.toBe("none");
    await expect(benefits).not.toContainText(/Centenas de técnicos|Milhares de clientes/);

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewport.width + 2);

    if (viewport.width === 1440) {
      const serviceCards = page.locator("#servicos [data-cinema-service]");
      const serviceImages = page.locator("#servicos img[data-cinema-service-image]");
      await expect(serviceCards).toHaveCount(8);
      await expect(serviceImages).toHaveCount(8);
      await page.locator("#servicos").scrollIntoViewIfNeeded();
      await expect.poll(
        () => serviceImages.evaluateAll((images) => images.filter((image) => image.complete && image.naturalWidth > 0).length),
        { timeout: 15_000 },
      ).toBe(8);
    }
  });
}
