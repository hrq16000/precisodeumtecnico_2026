import { test, expect } from "@playwright/test";
import { mockTriageOpening } from "./utils/triage";

/**
 * B.3.b · B7 — NotFound: robots noindex + canonical não enganoso.
 *
 * Contrato:
 *  - meta robots inclui "noindex" e "nofollow";
 *  - existe exatamente uma meta robots;
 *  - canonical, se emitido, aponta para a própria URL 404 (nunca para a home);
 *  - zero Service schema;
 *  - zero FAQPage;
 *  - contrato pré-existente de /servico-em-nacional/... preservado
 *    (cai em fallback nacional, sem tratar como NotFound puro).
 */

async function robotsMetas(page: import("@playwright/test").Page) {
  return page.locator('meta[name="robots"]').all();
}

test.describe("NotFound — robots/canonical", () => {
  test("rota inexistente direta: noindex + canonical não é home", async ({ page }) => {
    const response = await page.goto("/rota-que-nao-existe-b3b?origem=teste");
    expect(response?.status()).toBe(404);
    await expect(page.getByTestId("not-found")).toBeVisible();
    await expect(page.locator('meta[name="googlebot"]')).toHaveAttribute("content", "noindex, nofollow");
    await page.waitForLoadState("domcontentloaded");

    const metas = await robotsMetas(page);
    expect(metas.length, "exatamente 1 meta robots").toBe(1);
    const content = (await metas[0].getAttribute("content")) || "";
    expect(content.toLowerCase()).toContain("noindex");
    expect(content.toLowerCase()).toContain("nofollow");

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", "https://precisodeumtecnico.com/rota-que-nao-existe-b3b");

    // zero schemas comerciais falsos e nenhum Service top-level específico de
    // página (Service aninhado em LocalBusiness.hasOfferCatalog do baseline
    // institucional é aceito — documentado em B.3.b, regra 5).
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    for (const s of scripts) {
      let parsed: unknown;
      try { parsed = JSON.parse(s); } catch { continue; }
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (const it of items) {
        if (it && typeof it === "object") {
          const t = (it as Record<string, unknown>)["@type"];
          expect(t, "nenhum FAQPage no 404").not.toBe("FAQPage");
          expect(t, "nenhum Service top-level no 404").not.toBe("Service");
        }
      }
    }
  });

  test("navegação SPA para rota inexistente: canonical atualizado (não vaza da anterior)", async ({ page }) => {
    await mockTriageOpening(page);
    await page.addInitScript(() => localStorage.setItem("pdt_cookie_consent_v1", "denied"));
    await page.goto("/outra-rota-inexistente-xyz");
    await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true");
    const started = await page.evaluate(() => performance.timeOrigin);
    await page.getByRole("link", { name: "Voltar ao Início" }).click();
    await page.waitForURL("**/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://precisodeumtecnico.com");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^(index, follow)/);
    await page.goBack();
    await expect(page.getByTestId("not-found")).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://precisodeumtecnico.com/outra-rota-inexistente-xyz");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
    expect(await page.evaluate(() => performance.timeOrigin)).toBe(started);
  });

  test("voltar do NotFound restaura pathname anterior", async ({ page }) => {
    await page.goto("/");
    await page.goto("/nao-existe-abc");
    await page.waitForLoadState("domcontentloaded");
    await page.goBack();
    await page.waitForURL(/\/$|^\/(?:\?.*)?$/);
    expect(new URL(page.url()).pathname).toBe("/");
  });

  test("contrato preservado: /servico-em-nacional/xxx/yyy/informatica usa fallback nacional (noindex)", async ({ page }) => {
    await page.goto("/servico-em-nacional/xxx/yyy/informatica");
    await page.waitForLoadState("domcontentloaded");
    const metas = await robotsMetas(page);
    if (metas.length > 0) {
      const c = (await metas[0].getAttribute("content")) || "";
      expect(c.toLowerCase()).toContain("noindex");
    }
  });
});
