/** Every page, with its h1. A new page goes here, which puts it under every end-to-end test. */
export const PAGES: Record<string, string> = {
  "/": "Halite",
  "/privacy": "Privacy",
  "/privacy/vault": "Halite Vault privacy policy",
  "/privacy/website": "This website's privacy policy",
  "/support": "Support",
  "/support/vault": "Halite Vault support",
  "/licences": "Licences",
};

/** Any unknown address: Cloudflare serves the not-found page with status 404. */
export const NOT_FOUND = "/no/such/page";
export const NOT_FOUND_H1 = "There's nothing at this address.";

/** Every address to load: the pages and the not-found page. */
export const ADDRESSES: [string, string][] = [...Object.entries(PAGES), [NOT_FOUND, NOT_FOUND_H1]];

export const POLICIES = ["/privacy/vault", "/privacy/website"] as const;
