/**
 * TODO(badge): Apple's "Download on the App Store" badge (site.md §3, phase 1).
 *
 * PENDING. The badge is Apple's artwork: it's added unaltered and self-hosted from Apple's own
 * download (developer.apple.com, App Store marketing guidelines), with Halite Vault's App Store
 * link, by someone who has accepted Apple's terms. Then:
 *   1. put the file in public/badges/ and set APP_STORE_BADGE below;
 *   2. the Licences page lists it with Apple's terms (app/licences/page.tsx reads APP_STORE_BADGE).
 * Until then this renders nothing, in every build: there's no address for something that isn't
 * there (principle 4), and nothing says "coming soon".
 */
export const APP_STORE_BADGE: { src: string; href: string; width: number; height: number } | null = null;

export function AppStoreBadge() {
  if (!APP_STORE_BADGE) return null;
  const { src, href, width, height } = APP_STORE_BADGE;
  return (
    <a href={href}>
      <img src={src} width={width} height={height} alt="Download on the App Store" />
    </a>
  );
}
