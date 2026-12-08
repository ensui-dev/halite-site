import type { Metadata } from "next";

/**
 * A page's title and link preview. Every page shares the one preview image (site.md §2, Images)
 * and sets its own og:title and og:description. Next.js replaces `openGraph` as a whole when a
 * page sets it, so the image is repeated here for each page.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const image = { url: "/og-image.png", width: 1200, height: 630, alt: "Halite" };
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Halite", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
