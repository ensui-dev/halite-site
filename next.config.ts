import type { NextConfig } from "next";
import { assertReleaseReady } from "./lib/release.ts";
import { siteConfig } from "./site.config.ts";

// HALITE_SITE_RELEASE=1: refuse to build while site.config.ts has a placeholder (the contact
// name and address, the release date) or the Cloudflare cookie check isn't done.
assertReleaseReady(siteConfig, process.env);

// Fully static (site.md §2): `next build` writes out/, which Cloudflare Workers static assets
// serves as it is. There's no server, so the headers Halite Deploy sets in next.config.ts are
// written to out/_headers by scripts/postbuild.ts instead (lib/headers.ts), with a CSP per page.
//
// Cache Components and Partial Prefetching aren't supported with `output: "export"`, so the
// `ensureStatic` segment config isn't available; a static export already fails the build on
// anything that would render per request.
const config: NextConfig = {
  output: "export",
  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,
  // Script files carry integrity hashes; the CSP allows only the site's own origin for them.
  experimental: { sri: { algorithm: "sha256" } },
  images: { unoptimized: true },
};

export default config;
