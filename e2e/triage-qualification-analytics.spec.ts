import { test, expect } from "@playwright/test";
import { captureWindowOpen, completeConsoleTriage, mockTriageOpening, readOpenedWaUrl, decodeWaText } from "./utils/triage";

test("abertura da triagem mantém origem contextual no analytics local", async ({ page }) => {
  await mockTriageOpening(page);
  await page.goto("/formatacao-de-computador-curitiba?e2e=1");
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
  await page.locator("[data-triage-cta]").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect.poll(() => page.evaluate(
    () => (window as unknown as { __PDT_ANALYTICS_QUEUE__?: Record<string, unknown>[] })
      .__PDT_ANALYTICS_QUEUE__?.find((event) => event.event === "triage_open"),
  )).toMatchObject({
    event: "triage_open",
    source: "keyword_formatacao_de_computador_curitiba",
    page_path: "/formatacao-de-computador-curitiba",
  });
});

test("qualificação concluída mantém atendimento e exclui dados privados da telemetria", async ({ page }) => {
  test.setTimeout(120_000);
  // Nenhum POST real (inclusive notificação externa/Sentry), nem WhatsApp real.
  await page.route("**/*", (route) => route.request().method() === "POST" ? route.abort() : route.fallback());
  await mockTriageOpening(page);
  await captureWindowOpen(page);
  await page.goto("/triagem-preview?qa_private=sentinel#not-forwarded");
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 15_000 });
  await completeConsoleTriage(page, {
    contact: { name: "Cliente Fixture", email: "cliente@example.com", city: "Curitiba", neighborhood: "Batel" },
  });
  const href = await readOpenedWaUrl(page);
  expect(new URL(href).hostname).toBe("wa.me");
  expect(decodeWaText(href)).toContain("Bairro: Batel");

  const { qualification, flushed } = await page.evaluate(() => {
    const w = window as unknown as {
      __PDT_ANALYTICS_QUEUE__?: Record<string, unknown>[];
      __PDT_TRIAGE_BUFFER_FLUSHED__?: Record<string, unknown>[];
    };
    return {
      qualification: (w.__PDT_ANALYTICS_QUEUE__ ?? []).filter((e) => e.event === "triage_qualification"),
      flushed: (w.__PDT_TRIAGE_BUFFER_FLUSHED__ ?? []).filter((e) => e.event === "triage_qualification"),
    };
  });
  expect(qualification).toEqual([{
    event: "triage_qualification", source: "triagem-preview", page_path: "/triagem-preview",
    service: "videogame", completion_status: "completed",
  }]);
  expect(flushed).toEqual([{
    event: "triage_qualification", source: "triagem-preview", page_path: "/triagem-preview", ts: expect.any(Number),
  }]);
});
