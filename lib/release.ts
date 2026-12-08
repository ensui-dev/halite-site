import { PLACEHOLDERS, type SiteConfig } from "../site.config.ts";

/** The placeholder strings a release must not contain anywhere (config or built files). */
export const PLACEHOLDER_STRINGS: readonly string[] = Object.values(PLACEHOLDERS);

/** What still stops a release build, in words; empty when the config is ready. */
export function releaseProblems(config: SiteConfig): string[] {
  const problems: string[] = [];
  for (const [key, value] of Object.entries(config)) {
    if (typeof value === "string" && PLACEHOLDER_STRINGS.some((p) => value.includes(p))) {
      problems.push(`site.config.ts: ${key} is still the placeholder ${value}`);
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(config.policiesLastChanged) || Number.isNaN(Date.parse(config.policiesLastChanged))) {
    if (!PLACEHOLDER_STRINGS.includes(config.policiesLastChanged)) {
      problems.push(`site.config.ts: policiesLastChanged must be YYYY-MM-DD, not ${config.policiesLastChanged}`);
    }
  }
  if (!config.cloudflareCookieCheckDone) {
    problems.push(
      "site.config.ts: cloudflareCookieCheckDone is false. Check the live site for cookies from Cloudflare first (site.md §4, the website policy's Cookies line).",
    );
  }
  return problems;
}

export function isReleaseBuild(env: Record<string, string | undefined>): boolean {
  return env.HALITE_SITE_RELEASE === "1";
}

/** Throws with every problem listed when this is a release build and the config isn't ready. */
export function assertReleaseReady(config: SiteConfig, env: Record<string, string | undefined>): void {
  if (!isReleaseBuild(env)) return;
  const problems = releaseProblems(config);
  if (problems.length > 0) {
    throw new Error(`HALITE_SITE_RELEASE=1, but the site isn't ready to release:\n  - ${problems.join("\n  - ")}`);
  }
}

/** Placeholders left in a built file's text (the release check after the build). */
export function placeholdersInText(text: string): string[] {
  return PLACEHOLDER_STRINGS.filter((p) => text.includes(p));
}
