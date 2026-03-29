import { expect, test } from "@playwright/test";

test("Mo browser va truy cap Google", async ({ page }) => {
  await page.goto("https://www.google.com");
  await expect(page).toHaveTitle(/Google/i);
});

