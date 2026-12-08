# halite.sh

The suite's public website: the landing page, the privacy policies and the support pages (design:
`web/site.md` in the design workspace, D39). Phase 1: the landing page with Halite Vault,
`/privacy`, `/privacy/vault`, `/privacy/website`, `/support`, `/support/vault`, `/licences`, the
not-found page and `/.well-known/security.txt`.

- **Fully static:** Next.js with `output: "export"` writes `out/`, which Cloudflare Workers static
  assets serves as it is (`wrangler.jsonc`: an assets directory only, no Worker script, no
  observability). No cookies, no storage, no analytics, no third-party requests; every page works
  without JavaScript; light and dark follow the system only.
- **Headers:** `scripts/postbuild.ts` (run by `pnpm build`) writes `out/_headers`: the security
  headers of Halite Deploy's `next.config.ts` on every response, and a strict CSP per page
  (`default-src 'none'`, scripts only from the site or by the SHA-256 of each of that page's inline
  scripts). Any other address gets the not-found page's policy. See `lib/headers.ts`.
- **Shared packages:** `@halite/*` from one halite-common commit on GitHub (`pnpm sources`).
  `@halite/tokens` for the tokens and type roles, `@halite/ui/base.css` for the page basics. The
  font (Atkinson Hyperlegible Next, Latin, variable) is self-hosted from `fonts/`
  (`fonts/SOURCE`); its licence is served at `/licences/OFL.txt`.

## The values in site.config.ts

`site.config.ts` is the only place for the contact name, the contact address, the country and
Halite Vault's release date (the policies' "Last changed" date). A value that isn't decided yet
stays a placeholder (`__VAULT_RELEASE_DATE__` until the release date is set), so a normal build and
the tests work. A release build refuses them:

```sh
HALITE_SITE_RELEASE=1 pnpm build
```

fails with a list of what's left: a placeholder in `site.config.ts` or in any built file, or
`cloudflareCookieCheckDone` still false (the website policy's Cookies line is published only after
the live site is checked for cookies from Cloudflare).

## Working on it

```sh
pnpm install --frozen-lockfile
pnpm check            # types, ESLint, stylelint (tokens only) and the Vitest unit tests
pnpm sources          # @halite packages come from one halite-common commit
pnpm build            # out/, with out/_headers and out/.well-known/security.txt
CHROMIUM_PATH=/usr/bin/chromium pnpm e2e
```

`pnpm e2e` serves `out/` with `e2e/serve.ts`, which follows Cloudflare's rules from
`wrangler.jsonc` (`drop-trailing-slash`, `404-page`) and applies `out/_headers` as Cloudflare does.
For every page and the not-found page it checks: zero CSP violations and one strict CSP; no
cookies, storage or third-party requests; the page with JavaScript off; axe (WCAG 2.2 AA) in light
and dark, each with and without more contrast; one h1, headings in order, landmarks and the skip
link. Policies are checked for the template's fixed section ids and order, and for print.

A new page goes into `e2e/pages.ts`.

## Policies

`components/policy.tsx` is the template (site.md §4); the words are in `content/privacy/`. Each
policy is a `PolicyHistory`: the current version and the earlier ones. There's no earlier version
yet, so there's no "Earlier versions" link. To publish a change, move the current version into
`earlier` (newest first), put the new text in `current`, and add
`app/privacy/<app>/[date]/page.tsx` rendering `<PolicyPage history={…} version={…} />` for each
earlier version, with `generateStaticParams` from `earlier`. Its address is
`/privacy/<app>/<that version's Last changed date>` and never changes.

## Assets

- The working marks (the salt cube, D25 as amended 2026-12-08) come from the design workspace's
  `web/proposals/marks/working/`, copied as they are:
  - `public/favicon.svg`, `favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`: the suite's
    `web/halite-favicon.svg`, `-32.png`, `-16.png` and `halite-apple-touch-icon.png`;
  - the top bar's suite mark: `web/halite-mark.svg`, inlined in `components/mark.tsx`;
  - `public/marks/`: Vault's colour art for its section (`svg/vault-icon.svg`, `-dark.svg`).
- `public/og-image.png`: the link-preview image from the design workspace (`web/site-assets`).
- The App Store badge (Apple's artwork, `public/badges/`) shows once `vaultOnAppStore` is true in `site.config.ts`, after Halite Vault is on sale.
