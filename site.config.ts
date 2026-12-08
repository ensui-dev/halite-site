/**
 * The site's values that aren't the design's to give: who is responsible, where to write, and the
 * dates. This is the only place they live (site.md W-SITE-2, W-SITE-3: the owner's details aren't
 * kept in the design repository; the owner gave them for this site on 2026-12-08).
 *
 * A value that isn't decided yet stays a `__…__` placeholder, so a normal build and the tests run. A release build
 * (`HALITE_SITE_RELEASE=1 pnpm build`) fails while any placeholder is left (lib/release.ts).
 */
export const PLACEHOLDERS = {
  contactName: "__CONTACT_NAME__",
  contactEmail: "__CONTACT_EMAIL__",
  vaultReleaseDate: "__VAULT_RELEASE_DATE__",
} as const;

export type SiteConfig = {
  /** The responsible person (the controller), W-SITE-3: the owner's name. */
  contactName: string;
  /** The one address for privacy and support, W-SITE-2. */
  contactEmail: string;
  /** Shown after the name in "Who's responsible" when set (W-SITE-3 (a): "with the country"). */
  contactCountry: string | null;
  /**
   * Halite Vault's App Store release date, `YYYY-MM-DD`. The Vault policy's "Last changed" date
   * (and this website's policy, published with it) is this date.
   */
  vaultReleaseDate: string;
  /**
   * Whether the live site has been checked and has no cookies from Cloudflare (site.md §4,
   * the website policy's Cookies line is published only after that check). A release build fails
   * while this is false.
   */
  cloudflareCookieCheckDone: boolean;
  /** Halite Vault's App Store page (Apple ID 6843857491). */
  vaultAppStoreUrl: string;
  /**
   * Whether Halite Vault is on sale on the App Store. Until then its page says "not available", so
   * the badge isn't shown (principle 4: no link to something that isn't there).
   */
  vaultOnAppStore: boolean;
  /** The site's own address, for link previews and security.txt. */
  origin: string;
};

export const siteConfig: SiteConfig = {
  contactName: "Mario Ferreira",
  contactEmail: "ensui.dev@gmail.com",
  contactCountry: "Portugal",
  vaultReleaseDate: PLACEHOLDERS.vaultReleaseDate,
  cloudflareCookieCheckDone: false,
  vaultAppStoreUrl: "https://apps.apple.com/app/id6843857491",
  vaultOnAppStore: false,
  origin: "https://halite.sh",
};
