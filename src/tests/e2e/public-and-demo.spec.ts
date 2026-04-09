import { expect, test } from "@playwright/test";

test("public site and demo routes render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Sentra Nexus" })).toBeVisible();

  await page.goto("/contact");
  await expect(page.getByRole("button", { name: /submit request/i })).toBeVisible();

  await page.goto("/demo");
  await expect(page.getByRole("heading", { name: /command center/i })).toBeVisible();

  await page.goto("/demo/ai-decision-assist");
  await expect(page.getByText(/recommendation requires human approval/i)).toBeVisible();
});
