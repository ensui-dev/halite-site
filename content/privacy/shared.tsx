import { ContactAddress } from "@/components/contact";
import { siteConfig } from "@/site.config";

/*
 * The fixed sections whose wording site.md §4 calls "the template's fixed wording" but doesn't
 * write out ("Your rights" and "Who's responsible"). The lines marked NOT-IN-SPEC are a minimal
 * draft from the template table (access, correction, deletion, complaint to a data protection
 * authority; the controller and the address, W-SITE-2, W-SITE-3). They need web UX's wording and
 * the owner's approval before release.
 */

/** NOT-IN-SPEC: draft wording for "Your rights". */
export function Rights() {
  return (
    <p>
      You can ask us for a copy of your data, and to correct or delete it, by writing to <ContactAddress />. You can also complain to a data
      protection authority.
    </p>
  );
}

/** "Who's responsible and how to reach them": the name (and country, if set) and the address. */
export function Responsible() {
  const { contactName, contactCountry } = siteConfig;
  return (
    <p>
      {contactName}
      {contactCountry ? `, ${contactCountry}` : null}
      <br />
      <ContactAddress />
    </p>
  );
}

/** The first sentence of the template's "Changes to this policy" (site.md §4). */
export const CHANGES_FIRST =
  "When this policy changes, the date at the top changes and the earlier version stays readable at its own address.";
