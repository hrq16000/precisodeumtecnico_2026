import { expect, test } from "@playwright/test";

test("mobile Home opens the canonical triage on its origin and restores consent", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");
  const consent = page.getByRole("region", { name: "Consentimento de cookies" });
  await expect(consent).toBeVisible();
  await page.locator('[data-wa-source="hero"]').click();
  const triage = page.getByRole("dialog");
  await expect(triage).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  await expect(consent).toBeHidden();
  await triage.getByRole("button", { name: /PC \/ Notebook/ }).click();
  await expect(triage.getByText("Etapa 2/7", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(triage).toBeHidden();
  await expect(consent).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
});

test("search confirms a real place with keyboard before opening triage", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-cinematic-ready", "true");
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  await page.getByTestId("smart-search-equipment").selectOption("pc_notebook");
  const place = page.getByTestId("smart-search-place");
  await place.fill("Curitiba");
  await expect(page.getByTestId("smart-search-suggestions")).toBeVisible();
  await place.press("ArrowDown");
  await place.press("Enter");
  await expect(page.getByTestId("smart-search-suggestions")).toBeHidden();
  await expect(place).toHaveValue(/Curitiba/);
  await page.getByTestId("smart-search-triage").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL(/(?:localhost|127\.0\.0\.1).*\/.*$/);
});