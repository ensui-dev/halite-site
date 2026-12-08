import "@halite/tokens/css/vault.css";
import "@halite/tokens/css/type.css";
import "@halite/ui/base.css";
import "./site.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { TopBar } from "@/components/top-bar";
import { assertReleaseReady } from "@/lib/release";
import { siteConfig } from "@/site.config";

// A release build stops here too if site.config.ts still has a placeholder (next.config.ts checks
// first; this covers `next build` run on its own).
assertReleaseReady(siteConfig, process.env);

// Atkinson Hyperlegible Next, self-hosted (type.md; fonts/SOURCE): one Latin woff2, variable
// weight. The tokens name the family; the variable points them at this file.
const sans = localFont({
  src: "../fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--site-font-sans",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin),
  title: { default: "Halite", template: "%s · Halite" },
  // The suite mark, not Vault's (site.md §2, Images).
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

// Light and dark follow the system only (D3); there's no switch, so nothing is stored.
export const viewport: Viewport = { colorScheme: "light dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <TopBar />
        <main id="main" className="page" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
