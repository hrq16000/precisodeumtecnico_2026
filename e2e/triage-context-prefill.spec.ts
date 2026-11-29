import { expect, test } from "@playwright/test";

const scenarios = [
  {
    path: "/servicos/troca-de-tela-tv-curitiba",
    source: "servicos_troca_tela_tv_curitiba",
    city: "Curitiba",
  },
  {
    path: "/servicos/troca-de-tela-tv/sao-jose-dos-pinhais",
    source: "servicos_troca_de_tela_tv_sao_jose_dos_pinhais",
    city: "São José dos Pinhais",
  },
];

for (const width of [390, 1440]) {
  for (const scenario of scenarios) {
    test(`${width}px: CTA contextual ${scenario.path}, sem navegação nem submissão`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      // Não envia dados, analytics nem solicitações para serviços reais durante o QA.
      await page.route("**/*", async (route) => {
        if (!/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(route.request().url())) {
          await route.abort();
        } else {
          await route.continue();
        }
      });
      await page.goto(`${scenario.path}?e2e=1&triage=1`);
      // O bridge existente sinaliza o mount do React; nenhum click sintético.
      await page.waitForFunction(() => Boolean(window.__PDT_E2E__));
      const initialUrl = page.url();
      await page.locator(`button[data-triage-source="${scenario.source}"]`).first().click();
      const dialog = page.getByRole("dialog", { name: "Triagem técnica" });
      await expect(dialog).toBeVisible();
      await expect(dialog).toHaveCount(1);
      await expect(dialog.getByRole("heading", { name: /Identificação/i })).toBeVisible();
      await expect.poll(() => page.evaluate(() => {
        const draft = JSON.parse(sessionStorage.getItem("pdt_triage_draft_v1") || "null");
        return { equipment: draft?.state?.equipment, symptom: draft?.state?.symptom, city: draft?.state?.contact?.city };
      })).toEqual({ equipment: "tv", symptom: "screen_broken", city: scenario.city });
      // A pessoa pode voltar e corrigir a opção já preenchida.
      await dialog.getByRole("button", { name: /Voltar/i }).click();
      await expect(dialog.getByRole("heading", { name: /Qual é o equipamento/i })).toBeVisible();
      await expect(dialog.getByRole("button", { name: "TV", exact: true })).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      expect(page.url()).toBe(initialUrl);
    });
  }
}
