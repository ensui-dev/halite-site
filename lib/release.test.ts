import { describe, expect, it } from "vitest";
import { PLACEHOLDERS, siteConfig, type SiteConfig } from "../site.config.ts";
import { assertReleaseReady, placeholdersInText, releaseProblems } from "./release.ts";

const ready: SiteConfig = {
  ...siteConfig,
  contactName: "Test Person",
  contactEmail: "contact@example.net",
  policiesLastChanged: "2026-12-20",
  cloudflareCookieCheckDone: true,
};

describe("the release check", () => {
  it("lets a normal build run with the placeholders", () => {
    expect(() => assertReleaseReady(siteConfig, {})).not.toThrow();
  });

  it("fails a release build with every placeholder named", () => {
    const unfilled: SiteConfig = { ...siteConfig, ...PLACEHOLDERS };
    expect(() => assertReleaseReady(unfilled, { HALITE_SITE_RELEASE: "1" })).toThrow(/__CONTACT_NAME__[\s\S]*__CONTACT_EMAIL__[\s\S]*__POLICIES_LAST_CHANGED__/);
  });

  it("fails a release build until the Cloudflare cookie check is done", () => {
    expect(releaseProblems({ ...ready, cloudflareCookieCheckDone: false })).toEqual([expect.stringMatching(/cloudflareCookieCheckDone/)]);
  });

  it("refuses a release date that isn't YYYY-MM-DD", () => {
    expect(releaseProblems({ ...ready, policiesLastChanged: "20 December 2026" })).toEqual([expect.stringMatching(/YYYY-MM-DD/)]);
  });

  it("passes a ready config", () => {
    expect(() => assertReleaseReady(ready, { HALITE_SITE_RELEASE: "1" })).not.toThrow();
  });

  it("finds placeholders left in built text", () => {
    expect(placeholdersInText("<a href=\"mailto:__CONTACT_EMAIL__\">")).toEqual(["__CONTACT_EMAIL__"]);
    expect(placeholdersInText("<p>nothing</p>")).toEqual([]);
  });
});
