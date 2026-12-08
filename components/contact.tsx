import { siteConfig } from "@/site.config";

/** The one contact address for privacy and support (W-SITE-2), as a link. */
export function ContactAddress() {
  return <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>;
}
