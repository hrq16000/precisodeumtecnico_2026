import { test, expect } from "@playwright/test";

/**
 * Rodada 25.2 — NotFound deve ser silencioso em produção:
 * zero console.error, zero pageerror. A telemetria antes emitida via
 * console.error foi substituída por evento local sanitizado
 * (pushLocalAnalyticsEvent) sem querystring, referrer ou dados pessoais.
 */

test("NotFound: zero console.error e zero pageerror", async ({ page }) => {
  // A geolocalização de terceiros não é parte do contrato 404. Respostas
  // determinísticas e válidas: preservar qualquer erro de JS/asset local.
  for (const url of ["https://ipwho.is/**", "https://ipapi.co/**"]) {
    await page.route(url, route => route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ success: true, city: "Curitiba", region_code: "PR", country_code: "BR" }),
    }));
  }
  const errors: { text: string; url: string; browserConsole: boolean }[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push({ text: msg.text(), url: msg.location().url, browserConsole: true });
  });
  page.on("pageerror", (e) => errors.push({ text: `pageerror: ${e.message}`, url: "", browserConsole: false }));

  const res = await page.goto("/rota-que-nao-existe-25-2-abc");
  expect(res?.status()).toBe(404);
  await expect(page.getByTestId("not-found")).toBeVisible();
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true");

  const readQueue = () => page.evaluate(() => {
    const q = (window as unknown as { __PDT_ANALYTICS_QUEUE__?: Array<Record<string, unknown>> }).__PDT_ANALYTICS_QUEUE__ ?? [];
    return q.filter((e) => e.route_type === "not_found");
  });
  await expect.poll(async () => (await readQueue()).length).toBe(1);
  const queued = await readQueue();

  // O Chromium registra o status HTTP 404 do documento como mensagem de
  // rede. Ignorar apenas essa mensagem, não erros JS ou assets quebrados.
  const appErrors = errors.filter((e) =>
    !/googletagmanager|google-analytics|doubleclick/i.test(e.url) &&
    !e.text.startsWith("Warning:") &&
    !(e.browserConsole && e.url === res?.url() &&
      /^Failed to load resource: the server responded with a status of 404(?: \(.*\))?$/.test(e.text))
  );
  expect(appErrors, `Erros do app em NotFound:\n${appErrors.map((e) => e.text).join("\n")}`).toEqual([]);

  for (const e of queued) {
    // sem PII / querystring
    for (const [k, v] of Object.entries(e)) {
      expect(k.toLowerCase()).not.toMatch(/phone|email|referrer|utm|gclid|query/);
      if (typeof v === "string") expect(v).not.toContain("?");
    }
  }
});
