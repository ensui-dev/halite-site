import { ContactAddress } from "@/components/contact";
import { pageMetadata } from "@/lib/metadata";

// NOT-IN-SPEC: the description (site.md gives none for this page).
export const metadata = pageMetadata({
  title: "Halite Vault support",
  description: "Moving to a new iPhone, a lost or reset iPhone, a removed passcode, and codes that aren't accepted.",
  path: "/support/vault",
});

/**
 * App Store Connect's "Support URL" (site.md §1, §5): the contact address, then short answers in
 * mobile UX's words, each with an anchor that doesn't change.
 */
export default function VaultSupport() {
  return (
    <>
      <h1 className="title-page">Halite Vault support</h1>
      <p>
        <ContactAddress />
      </p>

      <h2 id="new-iphone" className="title-section">
        Moving to a new iPhone
      </h2>
      <p>
        On your old iPhone, open Halite Vault and save a backup file (Settings › Back up now). On the new iPhone, choose Restore from backup
        file and enter the backup's passphrase. Apple's iPhone transfer and iCloud backups don't move your accounts; the backup file does.
      </p>

      <h2 id="lost-iphone" className="title-section">
        Lost or reset your iPhone
      </h2>
      <p>Restore your latest backup file. Without one, add each account again from its service's setup link or QR code.</p>

      <h2 id="removed-passcode" className="title-section">
        Removed your passcode
      </h2>
      <p>
        Removing this iPhone's passcode deletes the key that opens your accounts. Set a passcode again, then open Halite Vault, choose Restore
        from backup file and enter its passphrase. Changing your passcode, or Face ID or Touch ID, doesn't delete the key. Before you remove a
        passcode, check that your backup file is up to date and that you know its passphrase.
      </p>

      <h2 id="codes-not-accepted" className="title-section">
        Codes aren't accepted
      </h2>
      <p>
        Codes depend on the time. Check that your iPhone sets its date and time automatically: Settings › General › Date & Time › Set
        Automatically. Then try the next code.
      </p>

      <h2 id="privacy" className="title-section">
        Privacy
      </h2>
      <p>
        <a href="/privacy/vault">Halite Vault privacy policy</a>
      </p>
    </>
  );
}
