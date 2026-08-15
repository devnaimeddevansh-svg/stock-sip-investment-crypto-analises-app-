import { test, expect } from "@playwright/test";

test.describe("Landing page", () => {
  test("loads and shows hero", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Understand Your Investments/i })).toBeVisible();
  });

  test("navigates to demo dashboard", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /View demo dashboard/i }).click();
    await expect(page).toHaveURL(/dashboard/);
  });
});

test.describe("Dashboard", () => {
  test("loads portfolio summary", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    await expect(page.getByText("Total Value")).toBeVisible();
  });
});

test.describe("AI Insights", () => {
  test("shows assistant interface", async ({ page }) => {
    await page.goto("/ai");
    await expect(page.getByRole("heading", { name: /AI Insights/i })).toBeVisible();
  });
});
