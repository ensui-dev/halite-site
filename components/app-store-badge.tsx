import { siteConfig } from "@/site.config";

/**
 * Apple's "Download on the App Store" badge (site.md §3, phase 1): Apple's artwork, unaltered and
 * self-hosted (public/badges/, downloaded from developer.apple.com's App Store marketing
 * guidelines), linking to Halite Vault's App Store page. Shown only once Vault is on sale
 * (`vaultOnAppStore` in site.config.ts); until then this renders nothing, and the Licences page
 * doesn't list it.
 */
export const APP_STORE_BADGE: { src: string; href: string; width: number; height: number } | null = siteConfig.vaultOnAppStore
  ? { src: "/badges/download-on-the-app-store.svg", href: siteConfig.vaultAppStoreUrl, width: 120, height: 40 }
  : null;

export function AppStoreBadge() {
  if (!APP_STORE_BADGE) return null;
  const { src, href, width, height } = APP_STORE_BADGE;
  return (
    <a href={href}>
      <img src={src} width={width} height={height} alt="Download on the App Store" />
    </a>
  );
}
