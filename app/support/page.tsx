import { ContactAddress } from "@/components/contact";
import { pageMetadata } from "@/lib/metadata";

// NOT-IN-SPEC: the description (site.md gives none for this page).
export const metadata = pageMetadata({
  title: "Support",
  description: "Support for Halite Vault.",
  path: "/support",
});

/** Support: one section per app, and the contact address (site.md §1). */
export default function Support() {
  return (
    <>
      <h1 className="title-page">Support</h1>
      <p>
        <ContactAddress />
      </p>
      <h2 className="title-section">Halite Vault</h2>
      <p>
        <a href="/support/vault">Halite Vault support</a>
      </p>
    </>
  );
}
