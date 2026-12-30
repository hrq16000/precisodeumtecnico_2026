import { test, expect, type BrowserContext, type Page } from "@playwright/test";

/**
 * Rodada 14 — Fluxo de localização/GPS + WhatsApp context.
 * Todos os cenários usam mocks (Nominatim/IP) e coords injetadas via Playwright.
 */

const CURITIBA = { latitude: -25.4372, longitude: -49.2916, accuracy: 20 };

const NOMINATIM_OK = {
  address: {
    road: "Alameda Dr. Carlos de Carvalho",
    house_number: "555",
    suburb: "Batel",
    city: "Curitiba",
    state: "Paraná",
    state_code: "PR",
    country: "Brasil",
    country_code: "br",
    postcode: "80430-180",
  },
};

async function mockNominatimOk(context: BrowserContext) {
  await context.route("**/nominatim.openstreetmap.org/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(NOMINATIM_OK),
    }),
  );
}
async function mockNominatimFail(context: BrowserContext) {
  await context.route("**/nominatim.openstreetmap.org/**", (route) =>
    route.abort(),
  );
}
async function grantGps(context: BrowserContext) {
  // Sem `origin` — vale para qualquer origem no context (localhost:5173 ou :8080).
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation(CURITIBA);
}
async function disableTriage(context: BrowserContext) {
  // Força wa.me direto (não button do TriageWizard) para observar o link.
  await context.addInitScript(() => {
    try {
      window.localStorage.setItem("triage", "0");
    } catch {
      /* noop */
    }
  });
}

async function openLocation(page: Page) {
  await expect(page.getByTestId("smart-location-dialog")).toHaveCount(0);
  await expect(page.getByTestId("geo-status-chip")).toHaveAttribute(
    "data-geo-status",
    "detected",
  );
  await page.getByTestId("geo-status-chip").click();
  await expect(page.getByTestId("smart-location-dialog")).toBeVisible();
}
test.beforeEach(async ({ context }) => {
  await context.route("**/ipwho.is/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        city: "Curitiba",
        region_code: "PR",
        country_code: "BR",
      }),
    }),
  );
  await context.route("**/ipapi.co/**", (route) => route.abort());
});
// ─── A ────────────────────────────────────────────────────────────────────────
test("A: GPS explícito salva apenas cidade e UF", async ({ context, page }) => {
  await grantGps(context);
  await mockNominatimOk(context);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await openLocation(page);
  await page.getByTestId("smart-location-gps").click();
  await expect(page.getByTestId("smart-location-success")).toBeVisible({
    timeout: 10_000,
  });
  await expect(page.getByTestId("smart-location-city")).toHaveValue("Curitiba");
  await expect(page.getByTestId("smart-location-neighborhood")).toHaveValue("");
  await expect(page.getByTestId("smart-location-street")).toHaveValue("");
  await expect(page.getByTestId("smart-location-accuracy")).toBeVisible();

  const parsed = JSON.parse(
    (await page.evaluate(() => localStorage.getItem("user_location_full_v1")))!,
  );
  expect(parsed.source).toBe("gps");
  expect(parsed.city).toBe("Curitiba");
  expect(parsed.neighborhood).toBeUndefined();
  expect(parsed.uf?.toUpperCase()).toBe("PR");
  for (const key of [
    "latitude",
    "longitude",
    "accuracy",
    "street",
    "number",
    "postalCode",
    "detectedAt",
    "reverseGeocodedAt",
  ])
    expect(parsed[key]).toBeUndefined();
  expect(
    await page.evaluate(() => localStorage.getItem("reverse_geocode_cache_v1")),
  ).toBeNull();
});

// ─── B ────────────────────────────────────────────────────────────────────────
test("B: falha GPS mantém sugestão IP, sem falso GPS", async ({
  context,
  page,
}) => {
  await grantGps(context);
  await mockNominatimFail(context);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await openLocation(page);
  await page.getByTestId("smart-location-gps").click();
  await expect(page.getByTestId("smart-location-warning")).toBeVisible({
    timeout: 10_000,
  });

  const parsed = JSON.parse(
    (await page.evaluate(() =>
      localStorage.getItem("user_location_full_v1"),
    )) || "{}",
  );
  expect(parsed.source).not.toBe("gps");
  expect(parsed.latitude).toBeUndefined();
  expect(parsed.accuracy).toBeUndefined();

  await page.getByTestId("smart-location-city").fill("Curitiba");
  await page.getByPlaceholder("UF").fill("PR");
  await page
    .getByTestId("smart-location-dialog")
    .getByRole("button", { name: "Confirmar", exact: true })
    .click();
  const after = JSON.parse(
    (await page.evaluate(() => localStorage.getItem("user_location_full_v1")))!,
  );
  expect(after.city).toBe("Curitiba");
  expect(after.source).toBe("manual");
});

// ─── C ────────────────────────────────────────────────────────────────────────
test("C: IP não sobrescreve GPS persistido e WhatsApp usa cidade/bairro", async ({
  context,
  page,
}) => {
  await disableTriage(context);
  await context.route("**/ipwho.is/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        city: "São Paulo",
        region_code: "SP",
        country_code: "BR",
      }),
    }),
  );
  await page.addInitScript(() => {
    localStorage.setItem(
      "user_location_full_v1",
      JSON.stringify({
        city: "Curitiba",
        uf: "PR",
        neighborhood: "Batel",
        latitude: -25.4372,
        longitude: -49.2916,
        accuracy: 20,
        source: "gps",
        savedAt: new Date().toISOString(),
        street: "Rua inferida secreta",
        number: "999",
        postalCode: "80000-000",
      }),
    );
    localStorage.setItem(
      "reverse_geocode_cache_v1",
      JSON.stringify({
        "-25.4372,-49.2916": {
          at: Date.now(),
          data: { street: "Rua inferida secreta" },
        },
      }),
    );
  });

  await page.goto("/assistencia-tecnica-curitiba", {
    waitUntil: "networkidle",
  });

  const stored = JSON.parse(
    (await page.evaluate(() => localStorage.getItem("user_location_full_v1")))!,
  );
  expect(stored.source).toBe("gps");
  expect(stored.city).toBe("Curitiba");
  expect(stored.latitude).toBeUndefined();
  expect(stored.street).toBeUndefined();
  expect(
    await page.evaluate(() => localStorage.getItem("reverse_geocode_cache_v1")),
  ).toBeNull();

  // Ao menos um link wa.me carrega cidade E bairro.
  await expect
    .poll(async () => {
      const hrefs = await page
        .locator('a[href*="wa.me"]')
        .evaluateAll((els) =>
          els.map((e) =>
            decodeURIComponent((e as HTMLAnchorElement).href).toLowerCase(),
          ),
        );
      return (
        hrefs.some((h) => h.includes("curitiba") && h.includes("batel")) &&
        !hrefs.some((h) => h.includes("rua inferida secreta"))
      );
    })
    .toBe(true);
});

// ─── D ────────────────────────────────────────────────────────────────────────
test("D: permissão negada mantém manual e não grava GPS falso", async ({
  context,
  page,
}) => {
  await context.clearPermissions();
  await mockNominatimOk(context);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await openLocation(page);
  await page.getByTestId("smart-location-gps").click();
  await expect(page.getByTestId("smart-location-error")).toBeVisible({
    timeout: 10_000,
  });

  await page.getByTestId("smart-location-city").fill("São José dos Pinhais");
  await page.getByPlaceholder("UF").fill("PR");
  await page.getByTestId("smart-location-neighborhood").fill("Centro");
  await page
    .getByTestId("smart-location-dialog")
    .getByRole("button", { name: "Confirmar", exact: true })
    .click();

  const parsed = JSON.parse(
    (await page.evaluate(() => localStorage.getItem("user_location_full_v1")))!,
  );
  expect(parsed.city).toBe("São José dos Pinhais");
  expect(parsed.source).toBe("manual");
  expect(parsed.latitude).toBeUndefined();
});

// ─── E ── WhatsApp: só coordenadas (sem endereço) não injeta cidade fabricada ─
test("E1: WhatsApp float com cidade/bairro no storage inclui ambos no link", async ({
  browser,
}) => {
  const context = await browser.newContext();
  await disableTriage(context);
  await context.addInitScript(() => {
    localStorage.setItem(
      "user_location_full_v1",
      JSON.stringify({
        city: "Pinhais",
        uf: "PR",
        neighborhood: "Centro",
        latitude: -25.44,
        longitude: -49.19,
        accuracy: 30,
        source: "gps",
        savedAt: new Date().toISOString(),
      }),
    );
  });
  const page = await context.newPage();
  await page.goto("/", { waitUntil: "networkidle" });
  const float = page.locator('a[data-wa-source="float"]').first();
  const readHref = async () =>
    decodeURIComponent((await float.getAttribute("href"))!).toLowerCase();
  await expect
    .poll(async () => {
      const href = await readHref();
      return href.includes("pinhais") && href.includes("centro");
    })
    .toBe(true);
  await expect(float).toHaveAttribute("data-city", "Pinhais");
  await expect(float).toHaveAttribute("data-neighborhood", "Centro");

  // Alteração confirmada na mesma aba não deixa o href ou metadados obsoletos.
  await page.evaluate(() => {
    localStorage.setItem(
      "user_location_full_v1",
      JSON.stringify({
        city: "Curitiba",
        neighborhood: "Batel",
        source: "manual",
      }),
    );
    window.dispatchEvent(new Event("user-location-updated"));
  });
  await expect
    .poll(async () => {
      const href = await readHref();
      return (
        href.includes("curitiba") &&
        href.includes("batel") &&
        !href.includes("pinhais")
      );
    })
    .toBe(true);
  await expect(float).toHaveAttribute("data-city", "Curitiba");
  await expect(float).toHaveAttribute("data-neighborhood", "Batel");
  await context.close();
});

test("E2: WhatsApp float sem cidade/bairro não fabrica localização", async ({
  browser,
}) => {
  const context = await browser.newContext();
  await disableTriage(context);
  await context.route("**/ipwho.is/**", (r) => r.abort());
  await context.route("**/ipapi.co/**", (r) => r.abort());
  await context.addInitScript(() => {
    localStorage.setItem(
      "user_location_full_v1",
      JSON.stringify({
        latitude: -25.44,
        longitude: -49.19,
        accuracy: 30,
        source: "gps",
        savedAt: new Date().toISOString(),
      }),
    );
  });
  const page = await context.newPage();
  await page.goto("/", { waitUntil: "networkidle" });
  const float = page.locator('a[data-wa-source="float"]').first();
  // A URL com origem da página só existe após a hidratação; o fallback SSR
  // genérico por si só não comprova ausência de localização inventada.
  await expect
    .poll(async () => decodeURIComponent((await float.getAttribute("href"))!))
    .toContain("source=/");
  const href = decodeURIComponent(
    (await float.getAttribute("href"))!,
  ).toLowerCase();
  expect(href).not.toContain("batel");
  expect(href).not.toContain("pinhais");
  expect(href).not.toContain("região aproximada");
  await context.close();
});

// ─── F ── Reset limpa storage e dispara evento ────────────────────────────────
test("F: botão de reset limpa storage após confirmação", async ({
  context,
  page,
}) => {
  await grantGps(context);
  await mockNominatimOk(context);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await openLocation(page);
  await page.getByTestId("smart-location-gps").click();
  await expect(page.getByTestId("smart-location-success")).toBeVisible({
    timeout: 10_000,
  });

  expect(
    await page.evaluate(() => localStorage.getItem("user_location_full_v1")),
  ).not.toBeNull();

  await page.getByTestId("smart-location-reset").click();
  await expect(page.getByTestId("smart-location-reset-confirm")).toBeVisible();
  await page.getByRole("button", { name: "Sim" }).click();

  expect(
    await page.evaluate(() => localStorage.getItem("user_location_full_v1")),
  ).toBeNull();
});

test("G: resultado GPS atrasado não sobrescreve correção manual", async ({
  context,
  page,
}) => {
  await grantGps(context);
  let release!: () => void;
  const waiting = new Promise<void>((resolve) => {
    release = resolve;
  });
  await context.route("**/nominatim.openstreetmap.org/**", async (route) => {
    await waiting;
    await route
      .fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(NOMINATIM_OK),
      })
      .catch(() => {});
  });
  await page.goto("/");
  await openLocation(page);
  const started = page.waitForRequest((req) =>
    req.url().includes("nominatim.openstreetmap.org"),
  );
  await page.getByTestId("smart-location-gps").click();
  await started;
  await page.getByTestId("smart-location-city").fill("Pinhais");
  await page.getByPlaceholder("UF").fill("PR");
  await page
    .getByTestId("smart-location-street")
    .fill("Rua informada pelo visitante");
  await page
    .getByTestId("smart-location-dialog")
    .getByRole("button", { name: "Confirmar", exact: true })
    .click();
  release();
  await expect
    .poll(
      async () =>
        JSON.parse(
          (await page.evaluate(() =>
            localStorage.getItem("user_location_full_v1"),
          )) || "{}",
        ).city,
    )
    .toBe("Pinhais");
  const value = JSON.parse(
    (await page.evaluate(() =>
      localStorage.getItem("user_location_full_v1"),
    )) || "{}",
  );
  expect(value.source).toBe("manual");
  expect(value.street).toBe("Rua informada pelo visitante");
  expect(value.latitude).toBeUndefined();
});

test("H: Escape conserva rascunho em memória até confirmação explícita", async ({
  page,
}) => {
  await page.goto("/");
  await openLocation(page);
  await page.getByTestId("smart-location-city").fill("Pinhais");
  await page
    .getByTestId("smart-location-dialog")
    .getByPlaceholder("UF")
    .fill("PR");
  await page.getByTestId("smart-location-street").fill("Rua em edição");
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("smart-location-dialog")).toHaveCount(0);
  const before = await page.evaluate(() =>
    localStorage.getItem("user_location_full_v1"),
  );
  expect(before).not.toContain("Rua em edição");
  await openLocation(page);
  await expect(page.getByTestId("smart-location-city")).toHaveValue("Pinhais");
  await expect(page.getByTestId("smart-location-street")).toHaveValue(
    "Rua em edição",
  );
  await page
    .getByTestId("smart-location-dialog")
    .getByRole("button", { name: "Confirmar", exact: true })
    .click();
  const stored = JSON.parse(
    (await page.evaluate(() =>
      localStorage.getItem("user_location_full_v1"),
    )) || "{}",
  );
  expect(stored).toMatchObject({
    city: "Pinhais",
    uf: "PR",
    street: "Rua em edição",
    source: "manual",
  });
});
