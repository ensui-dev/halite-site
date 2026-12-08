import { ContactAddress } from "@/components/contact";
import { siteConfig } from "@/site.config";

/* The template's fixed wording for "Your rights" and "Who's responsible" (site.md §4, "Fixed wording"). */

/** "Your rights", for what the policy covers ("Halite Vault", "this website"). */
export function Rights({ subject }: { subject: string }) {
  return (
    <p>
      You can ask us for a copy of what we hold about you, and ask us to correct or delete it, by writing to the address under{" "}
      <a href="#contact">Who's responsible and how to reach them</a>. We hold nothing about you from {subject}, so there's nothing for us
      to send, correct or delete. You can also complain to a data protection authority.
    </p>
  );
}

/** "Who's responsible and how to reach them": the name (and country, if set), the address, and how long messages are kept. */
export function Responsible() {
  const { contactName, contactCountry } = siteConfig;
  return (
    <>
      <p>
        {contactName}
        {contactCountry ? `, ${contactCountry}` : null}
        <br />
        <ContactAddress />
      </p>
      <p>If you write to us, we keep your message and address only to answer you, and delete them within 12 months.</p>
    </>
  );
}

/** The first sentence of the template's "Changes to this policy" (site.md §4). */
export const CHANGES_FIRST =
  "When this policy changes, the date at the top changes and the earlier version stays readable at its own address.";
