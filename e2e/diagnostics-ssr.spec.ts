import { test, expect } from "@playwright/test";

for (const path of ["/diagnostics", "/diagnostico"]) {
  test(`diagnóstico SSR sem JS, noindex e rota-alvo — ${path}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    try {
      const page = await context.newPage();
      const response = await page.goto(`${path}?path=%2Fprecos`, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle("Diagnóstico SEO | Schemas & Open Graph");
      await expect(page.locator('head meta[name="robots"]')).toHaveCount(1);
      await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
      await expect(page.getByRole("heading", { name: "Diagnóstico SEO", exact: true })).toBeVisible();
      await expect(page.getByRole("textbox", { name: "Rota para auditar" })).toHaveValue("/precos");
    } finally {
      await context.close();
    }
  });
}

test("diagnóstico hidrata rota-alvo e coleta o documento sem mudar a URL", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("https://ipwho.is/**", (route) => route.fulfill({ status: 503, body: "{}" }));
  await page.route("https://ipapi.co/**", (route) => route.fulfill({ status: 503, body: "{}" }));
  await page.addInitScript(() => {
    sessionStorage.setItem("user_location_prompted_v2", "1");
  });
  await page.goto("/diagnostics?path=%2Fprecos", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("textbox", { name: "Rota para auditar" })).toHaveValue("/precos");
  await expect(page.locator('iframe[title="audit-frame"]')).toHaveAttribute("src", "/precos");
  await expect(page.getByText("Auditando:", { exact: false })).toContainText("/precos");
  await expect(page).toHaveURL(/\/diagnostics\?path=(?:%2F|\/)precos$/i);
  await expect(page.locator('head meta[name="robots"]')).toHaveCount(1);
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(errors).toEqual([]);
});
