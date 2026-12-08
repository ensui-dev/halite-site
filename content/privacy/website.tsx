import type { Policy, PolicyHistory } from "@/components/policy";
import { siteConfig } from "@/site.config";
import { CHANGES_FIRST, Responsible, Rights } from "./shared";

/**
 * This website's privacy policy (site.md §4 draft, F-5). The Cookies line is published only after
 * the live site is checked and has no cookies from Cloudflare either; a release build
 * fails until `cloudflareCookieCheckDone` is set in site.config.ts. If any are found, the line
 * names them and why.
 */
const policy: Policy = {
  title: "This website's privacy policy",
  appliesTo: "halite.sh",
  summary: (
    <p>
      This website sets no cookies and has no analytics or tracking. We keep no logs of your visit. Cloudflare delivers the site and handles
      each request.
    </p>
  ),
  whatItKeeps: {
    heading: "What this website keeps, and where",
    // NOT-IN-SPEC: the one line for a section that doesn't apply (site.md §4 layout); needs approval.
    body: <p>Nothing. This website doesn't store anything about you in your browser.</p>,
  },
  whatWeReceive: (
    <p>
      Nothing. The site is a set of files that Cloudflare serves; there's no Halite server behind it, and we haven't turned on any logging
      or analytics.
    </p>
  ),
  others: (
    <p>
      Cloudflare hosts this website. To deliver each page, Cloudflare receives your request, including your IP address, your browser's
      details, the page and the time. <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a> covers what it
      keeps.
    </p>
  ),
  specific: [{ id: "cookies", heading: "Cookies", body: <p>This website doesn't set any cookies.</p> }],
  // NOT-IN-SPEC: site.md says only "deleting: nothing held by us"; worded as the Vault policy's last sentence.
  deleting: <p>We hold nothing about you from this website, so there's nothing for us to delete.</p>,
  rights: <Rights />,
  changes: <p>{CHANGES_FIRST}</p>,
  contact: <Responsible />,
};

export const WEBSITE_POLICY_DESCRIPTION = "This website sets no cookies and has no analytics or tracking.";

/** Published with the site, which ships with the Vault policy (site.md §3, phase 1). */
export const WEBSITE_POLICY: PolicyHistory = {
  address: "/privacy/website",
  current: { lastChanged: siteConfig.vaultReleaseDate, policy },
  earlier: [],
};
