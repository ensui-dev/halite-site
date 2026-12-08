import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ADDRESSES, POLICIES } from "./pages.ts";

// Light and dark follow the system (D3); each also with the system asking for more contrast.
const THEMES = [
  { name: "light", colorScheme: "light", contrast: "no-preference" },
  { name: "dark", colorScheme: "dark", contrast: "no-preference" },
  { name: "light, more contrast", colorScheme: "light", contrast: "more" },
  { name: "dark, more contrast", colorScheme: "dark", contrast: "more" },
] as const;

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

for (const [path] of ADDRESSES) {
  for (const theme of THEMES) {
    test(`${path} passes axe in the ${theme.name} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme.colorScheme, contrast: theme.contrast });
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }

  test(`${path} has one h1, headings in order, landmarks and a skip link`, async ({ page }) => {
    const fonts: string[] = [];
    page.on("response", (r) => {
      if (/\.(woff2?|ttf|otf)$/.test(new URL(r.url()).pathname)) fonts.push(r.url());
    });
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    expect(await page.locator("html").getAttribute("lang")).toBe("en");
    const levels = await page.locator("h1, h2, h3, h4").evaluateAll((hs) => hs.map((h) => Number(h.tagName[1])));
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    expect(levels[0]).toBe(1);
    levels.forEach((l, i) => i > 0 && expect(l - (levels[i - 1] ?? 1)).toBeLessThanOrEqual(1));
    for (const role of ["banner", "main", "contentinfo"] as const) await expect(page.getByRole(role)).toHaveCount(1);
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText("Skip to content");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    // Every in-page link leads somewhere.
    for (const href of await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    expect(fonts.length, fonts.join(", ")).toBeLessThanOrEqual(1);
  });
}

test("the top bar shows Privacy and Support from medium windows up; compact windows have them in the footer only", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const bar = page.getByRole("banner");
  await expect(bar.getByRole("link", { name: "Halite", exact: true })).toBeVisible();
  await expect(bar.getByRole("link", { name: "Privacy" })).toBeHidden();
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Privacy" })).toBeVisible();
  await page.setViewportSize({ width: 600, height: 800 });
  await expect(bar.getByRole("link", { name: "Privacy" })).toBeVisible();
  await expect(bar.getByRole("link", { name: "Support" })).toBeVisible();
});

test("the landing page has Halite Vault's section at #vault, with only what exists", async ({ page }) => {
  await page.goto("/#vault");
  const vault = page.locator("section#vault");
  await expect(vault.getByRole("heading", { level: 2 })).toHaveText("Halite Vault");
  await expect(vault).toContainText("Encrypted two-factor codes.");
  await expect(vault).toContainText("Requires iOS 26 or later");
  await expect(vault.getByRole("link", { name: "Halite Vault privacy policy" })).toHaveAttribute("href", "/privacy/vault");
  await expect(vault.getByRole("link", { name: "Halite Vault support" })).toHaveAttribute("href", "/support/vault");
  await expect(page.locator("body")).not.toContainText(/coming soon/i);
});

const FIXED_ORDER = ["summary", "what-it-keeps", "what-we-receive", "others", "deleting", "rights", "changes", "contact"];

for (const path of POLICIES) {
  test(`${path} follows the policy template`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("main")).toContainText("Last changed");
    const ids = await page.locator("main section > h2[id]").evaluateAll((hs) => hs.map((h) => h.id));
    // The fixed sections, in order, with the app's own sections between "others" and "deleting".
    expect(ids.filter((id) => FIXED_ORDER.includes(id))).toEqual(FIXED_ORDER);
    expect(ids.indexOf("others")).toBeLessThan(ids.indexOf("deleting"));
    await expect(page.locator("#summary")).toHaveText("In short");
    const toc = page.getByRole("navigation", { name: "On this page" });
    expect(await toc.getByRole("link").evaluateAll((as) => as.map((a) => a.getAttribute("href")))).toEqual(ids.map((id) => `#${id}`));
    // No earlier version yet, so no "Earlier versions" (no address for something that isn't there).
    await expect(page.getByText("Earlier versions")).toHaveCount(0);
  });

  test(`${path} prints cleanly: no top bar, links followed by their addresses`, async ({ page }) => {
    await page.emulateMedia({ media: "print" });
    await page.goto(path);
    await expect(page.getByRole("banner")).toBeHidden();
    const after = (selector: string) => page.locator(selector).first().evaluate((a) => getComputedStyle(a, "::after").content);
    expect(await after("footer a[href='/licences']")).toBe('" (https://halite.sh/licences)"');
    // In-page links and the contact address (its text is the address) print as they are.
    expect(await after("main a[href^='#']")).toBe("none");
    expect(await after("a[href^='mailto:']")).toBe("none");
  });
}

test("the Vault policy has the iPhone sections and anchors support answers can link to", async ({ page }) => {
  await page.goto("/privacy/vault");
  const ids = await page.locator("main section > h2[id]").evaluateAll((hs) => hs.map((h) => h.id));
  expect(ids).toEqual(["summary", "what-it-keeps", "what-we-receive", "others", "backups", "autofill", "copying", "sync", "deleting", "rights", "changes", "contact"]);
  await expect(page.locator("main")).toContainText("Applies to: Halite Vault for iPhone");
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", "Your accounts and codes stay on your iPhone, encrypted.");
});

test("the Vault support page has an anchor for each answer", async ({ page }) => {
  await page.goto("/support/vault");
  const ids = await page.locator("main h2[id]").evaluateAll((hs) => hs.map((h) => h.id));
  expect(ids).toEqual(["new-iphone", "lost-iphone", "removed-passcode", "codes-not-accepted", "privacy"]);
});

test("every page has its own link preview and the shared image", async ({ page }) => {
  for (const [path] of ADDRESSES.slice(0, -1)) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:title"]'), path).toHaveCount(1);
    await expect(page.locator('meta[property="og:description"]'), path).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]'), path).toHaveAttribute("content", "https://halite.sh/og-image.png");
    await expect(page.locator('meta[name="twitter:card"]'), path).toHaveAttribute("content", "summary_large_image");
  }
});
