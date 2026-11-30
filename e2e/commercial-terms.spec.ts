import { test, expect } from "@playwright/test";

const BASE = process.env.E2E_BASE_URL || "http://127.0.0.1:5173";

test.describe("Termos comerciais — alinhamento global", () => {
  test("/termos-orcamento-pre-aprovado expõe regra oficial completa", async ({ page }) => {
    await page.goto(`${BASE}/termos-orcamento-pre-aprovado`, { waitUntil: "networkidle" });
    const body = await page.locator("body").innerText();

    // Valores oficiais
    expect(body).toContain("R$ 299,99");
    expect(body).toContain("R$ 99,99");

    // Escopo pré-aprovado
    expect(body.toLowerCase()).toContain("não inclui peças");
    expect(body.toLowerCase()).toMatch(/materiais|componentes/);
    expect(body.toLowerCase()).toContain("logística com seguro");

    // Cancelamento cobre parceiros
    expect(body.toLowerCase()).toContain("parceiros");

    // Fila mínima
    expect(body).toMatch(/3 dias úteis|72 horas úteis/);
  });

  test("/precos mantém valores oficiais consistentes", async ({ page }) => {
    await page.goto(`${BASE}/precos`, { waitUntil: "networkidle" });
    const body = await page.locator("body").innerText();
    expect(body).toContain("R$ 99,99");
    // Não deve conter variações divergentes no contexto de visita/diagnóstico
    expect(body).not.toMatch(/visita.*R\$ ?99,00/i);
    expect(body).not.toMatch(/visita.*R\$ ?90(\D|$)/i);
  });

  test("landings públicas não anunciam peças inclusas no pré-aprovado", async ({ page }) => {
    for (const path of ["/assistencia-tecnica", "/assistencia-tecnica-curitiba"]) {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
      const body = (await page.locator("body").innerText()).toLowerCase();
      expect(body).not.toContain("peças inclusas");
      expect(body).not.toContain("materiais inclusos");
      expect(body).not.toContain("conserto garantido por r$");
    }
  });

  test("RMC /servico-em/curitiba/informatica usa R$ 299,99 no pré-aprovado (sem R$ 300,00 legado)", async ({ page }) => {
    await page.goto(`${BASE}/servico-em/curitiba/informatica`, { waitUntil: "networkidle" });
    const body = await page.locator("body").innerText();
    expect(body).toContain("R$ 299,99");
    // Contexto pré-aprovado nunca pode reaparecer com o valor legado.
    expect(body).not.toMatch(/pr[ée]-aprovado[^R]*R\$ ?300,00/i);
    expect(body).not.toMatch(/or[çc]amento[^R]*R\$ ?300,00/i);
  });

  test("home mantém SLA curto, horário, stats mobile e prova social sem CTA duplicado", async ({ page }) => {
    const viewports = [
      { width: 390, height: 844, padding: "12px", iconSize: "28px", fontSize: "20px" },
      { width: 768, height: 844, padding: "20px", iconSize: "40px", fontSize: "24px" },
      { width: 1440, height: 900, padding: "20px", iconSize: "40px", fontSize: "24px" },
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

      const hero = page.locator("[data-cinema-hero]");
      await expect(hero).toContainText("Prazo: a partir de 3 dias úteis");
      await expect(hero).toContainText("Atendimento presencial: 08h às 22h");
      await expect(hero).not.toContainText("72 horas úteis a 3 semanas");

      const stats = hero.locator("[data-cinema-card]");
      await expect(stats).toHaveCount(4);
      await expect(stats.first()).toHaveCSS("padding", viewport.padding);
      await expect(stats.first().locator("svg").first()).toHaveCSS("width", viewport.iconSize);
      await expect(stats.first().locator("[data-cinema-stat]")).toHaveCSS("font-size", viewport.fontSize);

      const socialProof = page.locator("[data-social-proof]");
      await expect(socialProof.locator("[data-trust-strip]")).toBeVisible();
      await expect(socialProof.locator('[data-wa-source="social-proof"]')).toHaveCount(0);

      const services = page.locator("#servicos");
      await expect(services.locator(".container-custom")).toHaveCount(1);
      const iconChip = services.locator("[data-cinema-service]").first().locator(".absolute.top-3.left-3");
      await expect(iconChip).toHaveClass(/bg-background\\/90/);
      await expect(iconChip).toHaveClass(/text-blue-600/);
    }
  });

  test("home / não emite aggregateRating ou reviewCount globais", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const scripts = await page.locator('script[type="application/ld+json"]').allInnerTexts();
    const dumped = scripts.join("\n");
    expect(dumped.includes('"aggregateRating"')).toBe(false);
    expect(dumped.includes('"reviewCount"')).toBe(false);
  });
});
