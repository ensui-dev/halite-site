// After `next build`: writes out/_headers (a strict CSP per page, lib/headers.ts) and
// out/.well-known/security.txt, and for a release build checks that no placeholder is left in
// any built file. Run by `pnpm build`.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { headerRules, inlineContent, pageCsp, svgCsp, writeHeaders } from "../lib/headers.ts";
import { assertReleaseReady, isReleaseBuild, placeholdersInText } from "../lib/release.ts";
import { siteConfig } from "../site.config.ts";

const out = new URL("../out/", import.meta.url).pathname;
assertReleaseReady(siteConfig, process.env);

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

/** out/privacy/vault.html → /privacy/vault; out/index.html → /. */
function pagePath(file: string): string {
  const rel = relative(out, file).split(sep).join("/").replace(/\.html$/, "");
  return rel === "index" ? "/" : `/${rel.replace(/\/index$/, "")}`;
}

const pages: { path: string; csp: string }[] = [];
let fallbackCsp: string | undefined;
const problems: string[] = [];

for (const file of files(out)) {
  if (file.endsWith(".html")) {
    const { scripts, styles, styleAttributes } = inlineContent(readFileSync(file, "utf8"));
    if (styleAttributes > 0) problems.push(`${relative(out, file)} has ${styleAttributes} style attribute(s); the CSP allows none`);
    const csp = pageCsp({ scripts, styles });
    const path = pagePath(file);
    if (path === "/404") fallbackCsp = csp;
    // Next.js also writes _not-found.html; Cloudflare serves 404.html for unknown addresses.
    else if (!path.startsWith("/_")) pages.push({ path, csp });
  }
}
if (!fallbackCsp) problems.push("out/404.html is missing (app/not-found.tsx)");

// The SVG favicon switches colours with its own <style> (site.md §2); allow exactly that.
const favicon = join(out, "favicon.svg");
const faviconStyles = inlineContent(readFileSync(favicon, "utf8")).styles;
const rules = headerRules({ fallbackCsp: fallbackCsp ?? "default-src 'none'", pages });
rules.push({ pattern: "/favicon.svg", unset: ["Content-Security-Policy"], set: [["Content-Security-Policy", svgCsp(faviconStyles)]] });

// RFC 9116. Expires stays under a year; a rebuild moves it on.
const expires = new Date(Date.now() + 330 * 24 * 3600 * 1000);
expires.setUTCHours(0, 0, 0, 0);
mkdirSync(join(out, ".well-known"), { recursive: true });
writeFileSync(
  join(out, ".well-known", "security.txt"),
  [
    `Contact: mailto:${siteConfig.contactEmail}`,
    `Expires: ${expires.toISOString()}`,
    "Preferred-Languages: en",
    `Canonical: ${siteConfig.origin}/.well-known/security.txt`,
    "",
  ].join("\n"),
);

if (problems.length > 0) {
  console.error(`postbuild:\n  - ${problems.join("\n  - ")}`);
  process.exit(1);
}
writeFileSync(join(out, "_headers"), writeHeaders(rules));

if (isReleaseBuild(process.env)) {
  const left = files(out)
    .filter((f) => /\.(html|txt|json|js|xml|webmanifest)$/.test(f) || f.endsWith("_headers"))
    .flatMap((f) => placeholdersInText(readFileSync(f, "utf8")).map((p) => `${relative(out, f)}: ${p}`));
  if (left.length > 0) {
    console.error(`HALITE_SITE_RELEASE=1, but placeholders are left in the built site:\n  - ${left.join("\n  - ")}`);
    process.exit(1);
  }
}

console.log(`postbuild: _headers for ${pages.length} pages and the not-found page; .well-known/security.txt`);
