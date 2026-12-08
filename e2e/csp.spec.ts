import { expect, test, type Page } from "@playwright/test";
import { SECURITY_HEADERS } from "../lib/headers.ts";
import { ADDRESSES, NOT_FOUND } from "./pages.ts";

/** Records every CSP violation the page reports, from before its first script runs. */
async function watchViolations(page: Page): Promise<() => Promise<string[]>> {
  const console: string[] = [];
  page.on("console", (m) => {
    if (/Content.Security.Policy/i.test(m.text())) console.push(m.text());
  });
  await page.addInitScript(() => {
    const w = window as unknown as { violations: string[] };
    w.violations = [];
    document.addEventListener("securitypolicyviolation", (e) => {
      w.violations.push(`${e.violatedDirective}: ${e.blockedURI || "inline"} (${e.sourceFile}:${e.lineNumber})`);
    });
  });
  return async () => [...(await page.evaluate(() => (window as unknown as { violations: string[] }).violations)), ...console];
}

for (const [path] of ADDRESSES) {
  test(`${path} loads with zero CSP violations`, async ({ page }) => {
    const violations = await watchViolations(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(path === NOT_FOUND ? 404 : 200);
    await page.waitForLoadState("networkidle");
    expect(await violations()).toEqual([]);
  });

  test(`${path} carries one strict CSP and the security headers`, async ({ request }) => {
    const response = await request.get(path, { maxRedirects: 0 });
    const headers = response.headersArray();
    const csp = headers.filter((h) => h.name.toLowerCase() === "content-security-policy");
    expect(csp).toHaveLength(1);
    const policy = csp[0]?.value ?? "";
    expect(policy).toMatch(/^default-src 'none'; script-src 'self'( 'sha256-[A-Za-z0-9+/]+=*')+; style-src 'self'/);
    for (const directive of ["img-src 'self'", "font-src 'self'", "frame-ancestors 'none'", "base-uri 'none'", "form-action 'none'"]) {
      expect(policy).toContain(directive);
    }
    expect(policy).not.toMatch(/unsafe-|nonce-|data:|https?:/);
    for (const [name, value] of SECURITY_HEADERS) expect(response.headers()[name.toLowerCase()]).toBe(value);
    expect(response.headers()["set-cookie"]).toBeUndefined();
  });
}

test("the CSP really blocks an inline script that isn't listed", async ({ page }) => {
  const violations = await watchViolations(page);
  await page.goto("/");
  await page.evaluate(() => {
    const s = document.createElement("script");
    s.textContent = "window.ran = true";
    document.body.append(s);
  });
  expect(await page.evaluate(() => (window as unknown as { ran?: boolean }).ran)).toBeUndefined();
  expect((await violations()).join("\n")).toMatch(/script-src/);
});

test("addresses with a trailing slash or .html redirect to the page's one address", async ({ request }) => {
  for (const [from, to] of [
    ["/privacy/", "/privacy"],
    ["/privacy/vault.html", "/privacy/vault"],
    ["/index.html", "/"],
  ] as const) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(307);
    expect(response.headers().location, from).toBe(to);
  }
});

test("security.txt names the security contact", async ({ request }) => {
  const response = await request.get("/.well-known/security.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/plain/);
  const text = await response.text();
  expect(text).toMatch(/^Contact: mailto:\S+$/m);
  const expires = /^Expires: (.+)$/m.exec(text)?.[1] ?? "";
  const days = (Date.parse(expires) - Date.now()) / 86_400_000;
  expect(days).toBeGreaterThan(30);
  expect(days).toBeLessThan(366);
  expect(text).toContain("Canonical: https://halite.sh/.well-known/security.txt");
});

test("the _headers file itself isn't served", async ({ request }) => {
  expect((await request.get("/_headers")).status()).toBe(404);
});
