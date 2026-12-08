import { pageMetadata } from "@/lib/metadata";

// NOT-IN-SPEC: the description (site.md gives none for this page).
export const metadata = pageMetadata({
  title: "Privacy",
  description: "The privacy policies for Halite Vault and this website.",
  path: "/privacy",
});

/** The list of policies (site.md §1): only policies that exist. */
export default function Privacy() {
  return (
    <>
      <h1 className="title-page">Privacy</h1>
      <ul>
        <li>
          <a href="/privacy/vault">Halite Vault privacy policy</a>
        </li>
        <li>
          <a href="/privacy/website">This website's privacy policy</a>
        </li>
      </ul>
    </>
  );
}
