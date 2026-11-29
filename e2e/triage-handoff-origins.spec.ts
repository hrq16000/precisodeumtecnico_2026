import { test, expect } from "@playwright/test";
import {
  captureWindowOpen,
  completeConsoleTriage,
  decodeWaText,
  mockTriageOpening,
  readOpenedWaUrl,
  submitTriage,
} from "./utils/triage";

/**
 * Contrato de handoff preservado no V2: source/service/utm e página separados,
 * localização efetivamente pré-preenchida, consentimento e registro antes do WA.
 * Todas as escritas e a abertura externa são simuladas.
 */
const cases = [
  {
    name: "GPS completo (Curitiba/Batel)",
    storage: { key: "user_location_full_v1", value: { source: "gps", city: "Curitiba", uf: "PR", neighborhood: "Batel" } },
    city: "Curitiba", prefilledNeighborhood: "Batel", neighborhood: "Batel",
    cityToken: "curitiba", neighborhoodToken: "batel",
  },
  {
    name: "sem localização armazenada",
    storage: null,
    city: "", prefilledNeighborhood: "", neighborhood: "Centro",
    cityToken: "", neighborhoodToken: "centro",
  },
  {
    name: "localização parcial (cidade manual)",
    storage: { key: "user_region_v1", value: { source: "manual", city: "São José dos Pinhais" } },
    city: "São José dos Pinhais", prefilledNeighborhood: "", neighborhood: "Afonso Pena",
    cityToken: "sao-jose-dos-pinhais", neighborhoodToken: "afonso-pena",
  },
];

test.describe("Triage handoff V2 — três origens geográficas", () => {
  test.describe.configure({ timeout: 120_000 });

  for (const c of cases) {
    test(c.name, async ({ page }) => {
      // As rotas simuladas abaixo têm precedência. Qualquer outro POST (inclui
      // a server function de notificação) é bloqueado; nenhum e-mail real.
      await page.route("**/*", (route) =>
        route.request().method() === "POST" ? route.abort() : route.fallback(),
      );
      await mockTriageOpening(page);
      await captureWindowOpen(page);
      await page.addInitScript((storage) => {
        if (storage) localStorage.setItem(storage.key, JSON.stringify(storage.value));
      }, c.storage);

      const leadWrites: Record<string, unknown>[] = [];
      const termWrites: Record<string, unknown>[] = [];
      page.on("request", (req) => {
        if (req.method() !== "POST") return;
        const path = new URL(req.url()).pathname;
        if (path === "/rest/v1/leads") leadWrites.push(req.postDataJSON());
        if (path === "/rest/v1/terms_acceptances") termWrites.push(req.postDataJSON());
      });

      await page.goto("/triagem-preview?qa_origin=sentinel#not-forwarded");
      await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
      await completeConsoleTriage(page, { submit: false, preserveLocation: true });
      const city = page.locator("#triage-field-city");
      const bairro = page.locator("#triage-field-neighborhood");
      await expect(city).toHaveValue(c.city);
      await expect(bairro).toHaveValue(c.prefilledNeighborhood);

      // Nenhum dado deve ser escrito ou WhatsApp aberto antes da confirmação.
      expect(leadWrites).toHaveLength(0);
      expect(termWrites).toHaveLength(0);
      expect(await page.evaluate(() => (window as unknown as { __WA_OPENED__: string[] }).__WA_OPENED__)).toEqual([]);
      if (!c.prefilledNeighborhood) {
        await expect(page.getByRole("button", { name: /Agendar agora/i })).toBeDisabled();
        await bairro.fill(c.neighborhood);
      }

      await submitTriage(page);
      const href = await readOpenedWaUrl(page);
      expect(new URL(href).hostname).toBe("wa.me");
      const message = decodeWaText(href);
      expect(message).toContain("Origem: source=triage");
      expect(message).toContain("service=assistencia-tecnica");
      expect(message).toContain("utm_source=whatsapp_cta");
      expect(message).toContain("page=/triagem-preview");
      expect(message).not.toMatch(/source=\//);
      expect(message).not.toContain("qa_origin");
      expect(message).not.toContain("not-forwarded");
      expect(message).toContain("Equipamento: Videogame");
      expect(message).toContain("Problema: Não lê disco");
      expect(message).toContain("cat=videogame");
      expect(message).toContain(`Bairro: ${c.neighborhood}`);
      expect(message).toContain(`bairro=${c.neighborhoodToken}`);
      if (c.city) {
        expect(message).toContain(`Cidade: ${c.city}`);
        expect(message).toContain(`cidade=${c.cityToken}`);
      } else {
        expect(message).not.toContain("Cidade:");
        expect(message).not.toContain("cidade=");
      }

      expect(leadWrites).toHaveLength(1);
      expect(leadWrites[0]).toMatchObject({
        source: "triagem-preview", category: "videogame", neighborhood: c.neighborhood,
        triage_completed: true, terms_accepted: true, message,
      });
      expect(leadWrites[0].city ?? "").toBe(c.city);
      expect(termWrites).toHaveLength(1);
    });
  }
});
