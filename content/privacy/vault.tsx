import type { Policy, PolicyHistory } from "@/components/policy";
import { siteConfig } from "@/site.config";
import { CHANGES_FIRST, Responsible, Rights } from "./shared";

/**
 * Halite Vault privacy policy, iPhone (site.md §4 draft, checked by mobile UX; facts §6). Word for
 * word from the design; change it there first.
 */
const policy: Policy = {
  title: "Halite Vault privacy policy",
  appliesTo: "Halite Vault for iPhone",
  summary: (
    <p>
      Your accounts and codes stay on your iPhone, encrypted. Halite doesn't receive them. Halite Vault has no ads, no analytics and no
      tracking code, ours or anyone else's. It works without an account. Your backups are encrypted files that you keep.
    </p>
  ),
  whatItKeeps: {
    heading: "What Halite Vault keeps, and where",
    body: (
      <p>
        Each account you add (its service, its name, its setup key and, if you add one, its website) is stored on this iPhone, encrypted
        (ChaCha20-Poly1305). The key that opens it is protected by this iPhone's Secure Enclave, and only Face ID, Touch ID or this
        iPhone's passcode can unlock it. Your codes are made on this iPhone from each setup key. Your accounts aren't included in iCloud or
        computer backups of this iPhone, and the key can't leave it, so the only copy that leaves this iPhone is a backup file you save.
      </p>
    ),
  },
  whatWeReceive: (
    <p>
      Nothing. This version of Halite Vault doesn't connect to the internet, so nothing you add to it is sent to Halite or anyone else.
    </p>
  ),
  others: (
    <p>
      Apple runs the App Store, and Apple's privacy policy covers your download. If you've chosen to share analytics with app developers in
      your iPhone's settings, Apple may send us anonymous crash reports and usage statistics. We use them only to fix problems. They don't
      contain your accounts or codes.
    </p>
  ),
  specific: [
    {
      id: "backups",
      heading: "Backups",
      body: (
        <p>
          After your first account, Halite Vault asks you to save a backup file. The app encrypts it with your passphrase (Argon2id and
          ChaCha20-Poly1305) before it leaves the app. You choose where it goes, for example Files or AirDrop, and the privacy policy of that
          place applies to the file. Halite doesn't receive it, and no one can open it without your passphrase, including us.
        </p>
      ),
    },
    {
      id: "autofill",
      heading: "AutoFill",
      body: (
        <p>
          If you turn on Halite Vault for AutoFill in your iPhone's settings, iOS can fill a code into an app or a website on this iPhone.
          The code goes from Halite Vault to that app or website through iOS; Halite doesn't see it. To suggest codes, iOS keeps a list of
          the websites you've saved and their service names (for example "github.com, GitHub"), outside Halite Vault's encryption. It
          doesn't include account names, email addresses or codes. Only accounts with a website are on the list. Deleting an account or
          turning AutoFill off removes its entries.
        </p>
      ),
    },
    {
      id: "copying",
      heading: "Copying",
      body: (
        <p>
          A copied code stays on this iPhone's clipboard, isn't shared with your other Apple devices, and is cleared when the code changes.
        </p>
      ),
    },
    {
      id: "sync",
      heading: "Sync",
      body: (
        <p>
          Halite Vault doesn't sync between devices today. If a later version offers sync, it'll be off until you turn it on and it'll
          need a Halite account. Your accounts will be encrypted on your iPhone before they're sent. This policy will say exactly what sync
          sends before that version is released.
        </p>
      ),
    },
  ],
  deleting: (
    <p>
      Delete an account from its screen, or every account in Settings › Delete all accounts and start over. Deleting the app deletes your
      accounts from this iPhone. Delete your backup files wherever you saved them. The key that opened your accounts may stay in this
      iPhone's keychain, but with the app's data gone it can't open anything, and setting up Halite Vault again replaces it. We hold nothing
      about you from Halite Vault, so there's nothing for us to delete.
    </p>
  ),
  rights: <Rights subject="Halite Vault" />,
  changes: (
    <p>
      {CHANGES_FIRST} If a change affects what Halite Vault sends anywhere, this page describes it before the version that makes it is
      released.
    </p>
  ),
  contact: <Responsible />,
};

/** The In short panel's first sentence: the page's link-preview description (site.md §2). */
export const VAULT_POLICY_DESCRIPTION = "Your accounts and codes stay on your iPhone, encrypted.";

/** No earlier version yet, so the page has no "Earlier versions" link. */
export const VAULT_POLICY: PolicyHistory = {
  address: "/privacy/vault",
  current: { lastChanged: siteConfig.policiesLastChanged, policy },
  earlier: [],
};
