import { expect, test } from "@playwright/test";
import { ADDRESSES } from "./pages.ts";

// Every page works without JavaScript (site.md §2).
test.use({ javaScriptEnabled: false });

for (const [path, h1] of ADDRESSES) {
  test(`${path} works with JavaScript off`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Licences" })).toBeVisible();
  });
}

test("the site can be read through with JavaScript off", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Halite Vault privacy policy" }).click();
  await expect(page).toHaveURL(/\/privacy\/vault$/);
  await page.getByRole("link", { name: "Backups" }).click();
  await expect(page).toHaveURL(/#backups$/);
  await page.getByRole("contentinfo").getByRole("link", { name: "Support" }).click();
  await page.getByRole("link", { name: "Halite Vault support" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Halite Vault support");
  await page.getByRole("link", { name: "Halite", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
});
