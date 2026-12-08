import { describe, expect, it } from "vitest";
import { headerRules, headersFor, inlineContent, matches, pageCsp, parseHeaders, SECURITY_HEADERS, sha256Source, writeHeaders } from "./headers.ts";

describe("inline content", () => {
  it("finds inline scripts and styles, not script files", () => {
    const html = `<head><script src="/_next/a.js" async></script><script>self.a=1</script><style>p{}</style></head><body><script id="x">b()</script></body>`;
    expect(inlineContent(html)).toEqual({ scripts: ["self.a=1", "b()"], styles: ["p{}"], styleAttributes: 0 });
    expect(inlineContent(`<p style="color:red">`).styleAttributes).toBe(1);
  });
});

describe("the page policy", () => {
  it("is strict: nothing by default, scripts only from the site or by hash", () => {
    const csp = pageCsp({ scripts: ["self.a=1"], styles: [] });
    expect(csp).toBe(
      `default-src 'none'; script-src 'self' '${sha256Source("self.a=1")}'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
    );
    expect(csp).not.toMatch(/unsafe-|nonce-|data:|https:/);
  });

  it("hashes exactly the text the browser sees", () => {
    expect(sha256Source("")).toBe("sha256-47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=");
  });
});

describe("the _headers file", () => {
  const rules = headerRules({
    fallbackCsp: "default-src 'none'; script-src 'self' 'sha256-NOTFOUND'",
    pages: [
      { path: "/privacy/vault", csp: "default-src 'none'; script-src 'self' 'sha256-VAULT'" },
      { path: "/", csp: "default-src 'none'; script-src 'self' 'sha256-HOME'" },
    ],
  });
  const parsed = parseHeaders(writeHeaders(rules));

  it("round-trips through Cloudflare's format", () => {
    expect(parsed).toEqual(rules);
  });

  it("gives each page exactly its own policy and every security header", () => {
    const vault = headersFor(parsed, "/privacy/vault");
    expect(vault.get("content-security-policy")).toBe("default-src 'none'; script-src 'self' 'sha256-VAULT'");
    for (const [name, value] of SECURITY_HEADERS) expect(vault.get(name.toLowerCase())).toBe(value);
    expect(headersFor(parsed, "/").get("content-security-policy")).toContain("sha256-HOME");
  });

  it("gives any other address the not-found page's policy", () => {
    expect(headersFor(parsed, "/no/such/page").get("content-security-policy")).toContain("sha256-NOTFOUND");
    expect(headersFor(parsed, "/privacy/vault/").get("content-security-policy")).toContain("sha256-NOTFOUND");
  });

  it("joins a header two rules set, as Cloudflare does", () => {
    const joined = parseHeaders("/*\n  X-A: 1\n/a\n  X-A: 2\n");
    expect(headersFor(joined, "/a").get("x-a")).toBe("1, 2");
  });

  it("matches splats and placeholders", () => {
    expect(matches("/*", "/")).toBe(true);
    expect(matches("/privacy/:app", "/privacy/vault")).toBe(true);
    expect(matches("/privacy/:app", "/privacy/vault/2026-12-07")).toBe(false);
    expect(matches("/privacy", "/privacy/vault")).toBe(false);
  });

  it("refuses lines Cloudflare would reject", () => {
    expect(() => writeHeaders([{ pattern: "/", unset: [], set: [["X", "y".repeat(2001)]] }])).toThrow(/2000/);
  });
});
