import { Mark } from "./mark";
import styles from "./top-bar.module.css";

/**
 * The top bar (site.md §2): the suite mark and "Halite", linking home. Privacy and Support sit on
 * the right from medium windows up; on compact windows they're in the footer only. No app
 * switcher, account slot or sign-in link (W-SITE-1).
 */
export function TopBar() {
  return (
    <header className={styles.bar}>
      <a className={styles.home} href="/">
        <Mark app="halite" size="bar" />
        <span className="title-row">Halite</span>
      </a>
      <nav className={styles.nav} aria-label="Site">
        <a href="/privacy">Privacy</a>
        <a href="/support">Support</a>
      </nav>
    </header>
  );
}
