import { test, expect, type Page } from "@playwright/test";
import { suppressLocationPrompt } from "./utils/triage";

/**
 * B.3.b — Tracking de Curitiba por origem factual.
 *
 * Contrato:
 *  - o legacy `whatsapp_click` (dataLayer) carrega `source` exatamente
 *    como definido em `data-wa-source` do elemento clicado;
 *  - canal categórico no dataLayer, nunca UTM/gclid, URL ou dados privados;
 *  - atribuição UTM limitada no POST de auditoria (mockado, sem escrita real);
 *  - cada superfície tem sua origem própria (hero, service card,
 *    header, footer, float, matriz nacional) — não há coerção regex.
 */

const UTM_QS =
  "utm_source=google&utm_medium=cpc&utm_campaign=assist_cwb&utm_term=ps5&utm_content=hero&gclid=TESTGCLID123&description=FIXTURE_TEXT";
const CURITIBA_URL = `/assistencia-tecnica-curitiba?${UTM_QS}`;
const NACIONAL_URL = `/atendimento-nacional?${UTM_QS}`;

async function seedDataLayer(page: Page) {
  const auditRows: Array<Record<string, unknown>> = [];
  await page.addInitScript(() => {
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
  });
  // QA não deve enviar conversões fictícias aos sistemas externos.
  await page.context().route(/^https:\/\/[^/]*(?:googletagmanager\.com|google-analytics\.com|googleadservices\.com|doubleclick\.net)\//, (route) => route.abort());
  // Contexto também intercepta a primeira navegação de popups do rodapé.
  await page.context().route("**/wa.me/**", (route) => route.fulfill({ status: 200, body: "ok" }));
  await page.context().route("**/api.whatsapp.com/**", (route) => route.fulfill({ status: 200, body: "ok" }));
  await page.context().route("**/rest/v1/wa_bypass_events**", async (route) => {
    if (route.request().method() === "POST") {
      const payload = route.request().postDataJSON();
      auditRows.push(...(Array.isArray(payload) ? payload : [payload]));
    }
    const headers = {
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": route.request().headers()["access-control-request-headers"] ?? "*",
    };
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers });
    } else {
      await route.fulfill({ status: 201, headers, contentType: "application/json", body: "[]" });
    }
  });
  return auditRows;
}

async function whatsappEvents(page: Page) {
  return page.evaluate(() => {
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    return (w.dataLayer ?? []).filter((e) => e.event === "whatsapp_click");
  });
}

async function clickAnchor(page: Page, sel: string) {
  await page.locator(sel).first().evaluate((el) => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });
}

function expectSafeTracking(ev: Record<string, unknown>) {
  expect(ev.traffic_channel).toBe("google_ads");
  const allowedKeys = new Set([
    "event", "source", "service", "city", "bairro", "has_full_address",
    "source_component", "device_category", "traffic_channel",
  ]);
  expect(Object.keys(ev).filter((key) => !allowedKeys.has(key))).toEqual([]);
  expect(JSON.stringify(ev)).not.toMatch(/TESTGCLID123|FIXTURE_TEXT|wa\.me\//);
}

async function expectPrivateAudit(
  rows: Array<Record<string, unknown>>,
  source: string,
  bypass: boolean,
) {
  await expect.poll(() => rows.find((row) => row.source === source)).toMatchObject({
    source, bypass, kind: "whatsapp", channel: "pago",
    utm_source: "google", utm_medium: "cpc", utm_campaign: "assist_cwb",
    page_path: "/assistencia-tecnica-curitiba",
    href: "https://wa.me/",
  });
  expect(JSON.stringify(rows)).not.toMatch(/TESTGCLID123|FIXTURE_TEXT|utm_term|gclid/);
}

test.describe("Curitiba LP — tracking por superfície", () => {
  test("hero CTA emite whatsapp_click com source=landing-curitiba + canal pago seguro", async ({ page }) => {
    const auditRows = await seedDataLayer(page);
    await page.goto(CURITIBA_URL);
    await page.waitForLoadState("networkidle");

    await clickAnchor(page, 'a[data-wa-source="landing-curitiba"]');
    const ev = (await whatsappEvents(page)).find((e) => e.source === "landing-curitiba");
    expect(ev, "evento com source=landing-curitiba").toBeTruthy();
    expectSafeTracking(ev!);
    await expectPrivateAudit(auditRows, "landing-curitiba", false);
  });

  test("card de serviço emite source=curitiba-lp-service-card com service preservado", async ({ page }) => {
    await seedDataLayer(page);
    await page.goto(CURITIBA_URL);
    await page.waitForLoadState("networkidle");

    await clickAnchor(page, 'a[data-wa-source="curitiba-lp-service-card"]');
    const ev = (await whatsappEvents(page)).find((e) => e.source === "curitiba-lp-service-card");
    expect(ev, "evento com source=curitiba-lp-service-card").toBeTruthy();
    expectSafeTracking(ev!);
    // O contexto factual do card deve estar presente, não apenas quando conveniente.
    expect(ev!.city).toBe("Curitiba");
    const service = await page.locator('a[data-wa-source="curitiba-lp-service-card"]').first().getAttribute("data-service");
    expect(service).toBeTruthy();
    expect(ev!.service).toBe(service);
  });

  test("header CTA emite source=header em contexto Curitiba", async ({ page }) => {
    await seedDataLayer(page);
    await page.goto(CURITIBA_URL);
    await page.waitForLoadState("networkidle");

    await clickAnchor(page, 'a[data-wa-source="header"]');
    const ev = (await whatsappEvents(page)).find((e) => e.source === "header");
    expect(ev, "evento com source=header").toBeTruthy();
    expectSafeTracking(ev!);
  });

  test("footer (data-wa-keep=footer) emite source=footer sem abrir triagem", async ({ page }) => {
    const auditRows = await seedDataLayer(page);
    await page.goto(CURITIBA_URL);
    await page.waitForLoadState("networkidle");

    await clickAnchor(page, 'a[data-wa-source="footer"]');
    const ev = (await whatsappEvents(page)).find((e) => e.source === "footer");
    expect(ev, "evento com source=footer").toBeTruthy();
    expectSafeTracking(ev!);
    await expectPrivateAudit(auditRows, "footer", true);
  });

  test("float CTA emite source=float com origem própria", async ({ page }) => {
    await seedDataLayer(page);
    await page.goto(CURITIBA_URL);
    await page.waitForLoadState("networkidle");

    const floatSel = '[data-wa-source="float"]';
    await page.locator(floatSel).first().evaluate((el) => {
      el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
    const ev = (await whatsappEvents(page)).find((e) => e.source === "float");
    expect(ev, "evento com source=float").toBeTruthy();
    expectSafeTracking(ev!);
  });
});

test.describe("Matriz nacional — tracking próprio (não herda Curitiba)", () => {
  test("landing nacional emite source=national-service, não curitiba_lp_*", async ({ page }) => {
    await seedDataLayer(page);
    await page.goto(NACIONAL_URL);
    await page.waitForLoadState("networkidle");

    await clickAnchor(page, 'a[data-wa-source="national-service"]');
    const events = await whatsappEvents(page);
    const ev = events.find((e) => e.source === "national-service");
    expect(ev, "evento com source=national-service").toBeTruthy();
    expectSafeTracking(ev!);
    // nenhum evento aqui pode usar origem Curitiba
    for (const e of events) {
      expect(String(e.source ?? "")).not.toMatch(/curitiba/);
    }
  });
});

test.describe("Contrato invariante: pelo menos um evento legado por clique + canal seguro", () => {
  test("todos os wa.me da LP Curitiba mantêm canal categórico sem identificadores", async ({ page }) => {
    await seedDataLayer(page);
    await page.goto(CURITIBA_URL);
    await page.waitForLoadState("networkidle");

    const anchors = page.locator('a[href*="wa.me"]');
    const count = await anchors.count();
    expect(count).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < count; i++) {
      await anchors.nth(i).evaluate((el) => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
      });
    }
    const events = await whatsappEvents(page);
    expect(events.length).toBeGreaterThanOrEqual(count);
    for (const ev of events) expectSafeTracking(ev);
    // origens factuais reais (não regex): pelo menos uma variação além da padrão
    const distinctSources = new Set(events.map((e) => String(e.source)));
    expect(distinctSources.size).toBeGreaterThanOrEqual(2);
  });
});


test("kill-switch: clique real direto registra uma origem, sem abrir triagem", async ({ page }) => {
  const auditRows = await seedDataLayer(page);
  await suppressLocationPrompt(page);
  await page.addInitScript(() => {
    localStorage.setItem("pdt_cookie_consent_v1", "denied");
    localStorage.setItem("triage", "0");
  });
  await page.goto(CURITIBA_URL + "&triage=0");
  await expect(page.locator("body")).toHaveAttribute("data-wa-audit-ready", "true");
  const hero = page.locator('a[data-wa-source="landing-curitiba"]').first();
  await expect(hero).toBeVisible();
  // A navegação externa é interceptada no contexto, mas o clique é real.
  await hero.click();
  const events = await whatsappEvents(page);
  expect(events).toHaveLength(1);
  expect(events[0]).toMatchObject({ source: "landing-curitiba", service: "assistência técnica", city: "Curitiba" });
  expectSafeTracking(events[0]);
  await expectPrivateAudit(auditRows, "landing-curitiba", true);
  expect(auditRows.filter((row) => row.source === "landing-curitiba")).toHaveLength(1);
  await expect(page.getByRole("dialog", { name: "Triagem técnica" })).toHaveCount(0);
});
