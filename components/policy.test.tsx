import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VAULT_POLICY } from "@/content/privacy/vault";
import { WEBSITE_POLICY } from "@/content/privacy/website";
import { PolicyPage, policySections, versionAddress, type PolicyHistory } from "./policy";

const ids = (html: string) => [...html.matchAll(/<h2 id="([^"]+)"/g)].map((m) => m[1]);

describe("the policy template", () => {
  it("puts the fixed sections in the fixed order around the app's own", () => {
    expect(policySections(VAULT_POLICY.current.policy).map((s) => s.id)).toEqual([
      "what-it-keeps",
      "what-we-receive",
      "others",
      "backups",
      "autofill",
      "copying",
      "sync",
      "deleting",
      "rights",
      "changes",
      "contact",
    ]);
    expect(policySections(WEBSITE_POLICY.current.policy).map((s) => s.id)).toEqual([
      "what-it-keeps",
      "what-we-receive",
      "others",
      "cookies",
      "deleting",
      "rights",
      "changes",
      "contact",
    ]);
  });

  it("refuses an app section that takes a fixed id", () => {
    const policy = { ...VAULT_POLICY.current.policy, specific: [{ id: "rights", heading: "Rights", body: null }] };
    expect(() => policySections(policy)).toThrow(/fixed id/);
  });

  it("has no Earlier versions while there's no earlier version", () => {
    const html = renderToStaticMarkup(<PolicyPage history={VAULT_POLICY} />);
    expect(html).not.toContain("Earlier versions");
    expect(ids(html)).toEqual(["summary", "on-this-page", ...policySections(VAULT_POLICY.current.policy).map((s) => s.id)]);
  });

  // The structure for later: a dated version at /privacy/vault/<date>.
  const later: PolicyHistory = {
    ...VAULT_POLICY,
    current: { ...VAULT_POLICY.current, lastChanged: "2027-03-01" },
    earlier: [{ ...VAULT_POLICY.current, lastChanged: "2026-12-20" }],
  };
  const earlier = later.earlier[0] ?? later.current;

  it("lists earlier versions at their dated addresses", () => {
    const html = renderToStaticMarkup(<PolicyPage history={later} />);
    expect(html).toContain('<a href="#earlier-versions">Earlier versions</a>');
    expect(html).toContain('href="/privacy/vault/2026-12-20"');
    expect(versionAddress(later, earlier)).toBe("/privacy/vault/2026-12-20");
  });

  it("shows an earlier version with its dates and a link to the current policy", () => {
    const html = renderToStaticMarkup(<PolicyPage history={later} version={earlier} />);
    expect(html).toContain(
      'This is the policy as it was from <time dateTime="2026-12-20">20 December 2026</time> to <time dateTime="2027-03-01">1 March 2027</time>. <a href="/privacy/vault">Read the current policy</a>',
    );
    expect(html).not.toContain('href="#earlier-versions"');
  });
});
