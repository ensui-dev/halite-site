import { AppStoreBadge } from "@/components/app-store-badge";
import { Mark } from "@/components/mark";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

const LEAD = "Tools for running your own servers and sign-ins, and for keeping your two-factor codes.";

export const metadata = pageMetadata({ title: "Halite", description: LEAD, path: "/" });

/** The landing page, phase 1 (site.md §3): the heading, the lead and Halite Vault. */
export default function Home() {
  return (
    <>
      <h1 className="title-display">Halite</h1>
      <p className={styles.lead}>{LEAD}</p>

      <section id="vault" className={styles.app} aria-labelledby="vault-heading">
        <div className={styles.head}>
          <Mark app="vault" size="section" />
          <div>
            <h2 id="vault-heading" className="title-section">
              Halite Vault
            </h2>
            <p>Encrypted two-factor codes.</p>
          </div>
        </div>
        <ul className={styles.points}>
          <li>Works without an account. Sync between devices is optional and off until you turn it on.</li>
          <li>No ads, no analytics, no tracking.</li>
          <li>Backups that you keep, opened only with your passphrase.</li>
        </ul>
        <AppStoreBadge />
        <p className={styles.requires}>Requires iOS 26 or later</p>
        <ul className={styles.links}>
          <li>
            <a href="/privacy/vault">Halite Vault privacy policy</a>
          </li>
          <li>
            <a href="/support/vault">Halite Vault support</a>
          </li>
        </ul>
      </section>
    </>
  );
}
