import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const TERMS_NAME = "Termos de Orçamento Pré-Aprovado";

function termsDialog(page: Page) {
  return page.getByRole("dialog", { name: TERMS_NAME, exact: true });
}

function termsTrigger(page: Page, checkboxId = "terms-quick") {
  return page.locator(`form:has(#${checkboxId})`)
    .getByRole("button", { name: TERMS_NAME, exact: true });
}

// Isolate the terms flow from the independent, delayed location prompt.
// Real SSR controls may be visible before the app can process their clicks.
async function openFormPage(page: Page, path = "/") {
  await page.addInitScript(() => sessionStorage.setItem("user_location_prompted_v2", "1"));
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await expect(page.locator("body")).toHaveAttribute("data-triage-ready", "true", { timeout: 20_000 });
  const banner = page.locator("[data-cookie-consent]");
  await expect(banner).toBeVisible();
  await banner.getByRole("button", { name: "Recusar" }).click();
  await expect(banner).toHaveCount(0);
}

async function openTermsFromQuickForm(page: Page) {
  await termsTrigger(page).click();
}

test.describe("TermsDialog – flow + a11y", () => {
  test("Quick form: blocks submit until terms accepted", async ({ page }) => {
    await openFormPage(page);

    // Submit atual do QuickQuoteForm.
    const submit = page.getByRole("button", { name: "Iniciar Triagem Técnica", exact: true });
    await submit.scrollIntoViewIfNeeded();

    // Preenche campos obrigatórios.
    await page.getByPlaceholder("Seu nome completo").fill("Tester E2E");
    await page.getByPlaceholder(/9999/).first().fill("(41) 99999-9999");

    // Submit deve estar desabilitado enquanto os termos não forem aceitos.
    await expect(submit).toBeDisabled();

    await openTermsFromQuickForm(page);
    const dialog = termsDialog(page);
    await expect(dialog).toBeVisible();

    // Aceite fecha o dialog e marca o checkbox.
    await dialog.getByTestId("terms-accept").click();
    await expect(dialog).toBeHidden();
    await expect(page.locator("#terms-quick")).toBeChecked();

    // Ainda falta o serviço, mas o botão já pode habilitar pelo aceite.
    await expect(submit).toBeEnabled();
  });

  test("TermsDialog exibe R$ 99,99 e R$ 299,99 e nunca R$ 90", async ({ page }) => {
    await openFormPage(page);
    await openTermsFromQuickForm(page);
    const dialog = termsDialog(page);
    await expect(dialog).toBeVisible();

    const body = await dialog.innerText();

    // Valores oficiais presentes.
    expect(body).toContain("R$ 99,99");
    expect(body).toContain("R$ 299,99");

    // Nenhuma variação legada.
    expect(body).not.toMatch(/R\$\s?90,00/);
    expect(body).not.toMatch(/R\$\s?90(?!\d)/);
    expect(body).not.toMatch(/R\$\s?300,00/);

    // Cancelamento cobre bancada/coleta/parceiros.
    const lower = body.toLowerCase();
    expect(lower).toContain("parceiros");
    expect(lower).toContain("bancada");
    expect(lower).toContain("coleta");

    // Pré-aprovado exclui peças, componentes e materiais (literal).
    expect(lower).toContain("peças");
    expect(lower).toContain("componentes");
    expect(lower).toContain("materiais");

    // Fila mínima operacional.
    expect(lower).toContain("fila mínima");
    expect(body).toMatch(/3 dias úteis|72 horas úteis/);
  });


  test("ESC closes the dialog and focus is trapped inside", async ({ page }) => {
    await openFormPage(page);
    await openTermsFromQuickForm(page);

    const dialog = termsDialog(page);
    await expect(dialog).toBeVisible();

    // Foco inicial dentro do dialog.
    await expect.poll(() => dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);

    // Foco não escapa ao tabular.
    for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
    await expect.poll(() => dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(termsTrigger(page)).toBeFocused();
  });

  test("dataLayer receives terms_open / terms_accept / terms_full_page_click", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
    });
    await openFormPage(page);

    await openTermsFromQuickForm(page);
    const dialog = termsDialog(page);
    await expect(dialog).toBeVisible();

    // Impede navegação real ao clicar em "página completa".
    await page.evaluate(() => {
      document
        .querySelectorAll("a[href='/termos-orcamento-pre-aprovado']")
        .forEach((a) =>
          a.addEventListener("click", (e) => e.preventDefault(), { once: true }),
        );
    });
    await dialog.getByRole("link", { name: /Abrir página completa/i }).click();

    await dialog.getByTestId("terms-accept").click();

    const events = await page.evaluate(
      () =>
        ((window as unknown as { dataLayer: Array<{ event?: string; source?: string }> })
          .dataLayer ?? []).map((e) => ({ event: e.event, source: e.source })),
    );
    expect(events.filter((e) => e.event?.startsWith("terms_"))).toEqual([
      { event: "terms_open", source: "quick_form" },
      { event: "terms_full_page_click", source: "quick_form" },
      { event: "terms_accept", source: "quick_form" },
    ]);
    // Commercial acceptance must not silently grant analytics/ads consent.
    expect(await page.evaluate(() => localStorage.getItem("pdt_cookie_consent_v1"))).toBe("denied");
    await expect(page.locator('script[src*="googletagmanager.com"], script[src*="pagead2.googlesyndication.com"]')).toHaveCount(0);
  });

  test("axe: no critical a11y violations on open dialog", async ({ page }) => {
    await openFormPage(page);
    await openTermsFromQuickForm(page);
    await expect(termsDialog(page)).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include("[role='dialog'][aria-describedby='terms-dialog-description']")
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const serious = results.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact ?? ""),
    );
    expect(
      serious,
      JSON.stringify(serious.map((v) => ({ id: v.id, nodes: v.nodes.length })), null, 2),
    ).toEqual([]);
  });
});


// The trigger and the legal checkbox must be independent; the dialog must
// fit the viewport, remain scrollable and return keyboard focus on dismissal.
for (const width of [390, 768, 1440]) {
  for (const { path, checkboxId } of [
    { path: "/", checkboxId: "terms-quick" },
    { path: "/contato", checkboxId: "terms-contact" },
  ]) {
    test(`Termos: ${path} ${width}px — teclado, scroll e aceite explícito`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 768 ? 780 : 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await openFormPage(page, path);
      const trigger = termsTrigger(page, checkboxId);
      const checkbox = page.locator(`#${checkboxId}`);
      await expect(checkbox).not.toBeChecked();
      await expect(page.locator(`label[for="${checkboxId}"] button`)).toHaveCount(0);
      await trigger.focus();
      await page.keyboard.press("Enter");
      const dialog = termsDialog(page);
      await expect(dialog).toBeVisible();
      await expect.poll(() => dialog.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth;
      })).toBe(true);
      const content = dialog.getByRole("region", { name: "Conteúdo dos termos" });
      await expect.poll(() => content.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
      await content.focus();
      await page.keyboard.press("End");
      await expect.poll(() => content.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
      await expect(checkbox).not.toBeChecked();
      await trigger.click();
      await expect(dialog).toBeVisible();
      await dialog.getByTestId("terms-accept").click();
      await expect(dialog).toBeHidden();
      await expect(checkbox).toBeChecked();
      await expect(trigger).toBeFocused();
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(checkbox).toBeChecked();
      await expect(page.locator("[data-cookie-consent]")).toHaveCount(0);
    });
  }
}
