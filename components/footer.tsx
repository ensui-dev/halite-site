import { ContactAddress } from "./contact";
import styles from "./footer.module.css";

/** The footer (site.md §2): Privacy · Support · Licences · the contact address · "© 2026 Halite". */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <nav aria-label="Footer">
        <ul className={styles.list}>
          <li>
            <a href="/privacy">Privacy</a>
          </li>
          <li>
            <a href="/support">Support</a>
          </li>
          <li>
            <a href="/licences">Licences</a>
          </li>
          <li>
            <ContactAddress />
          </li>
          <li>© 2026 Halite</li>
        </ul>
      </nav>
    </footer>
  );
}
