import { cx } from "@/lib/cx";
import styles from "./mark.module.css";

/**
 * The marks (the working marks, D25 as amended 2026-12-08: the salt cube). Decorative: the name
 * always sits beside them, so they're hidden from screen readers.
 *
 * - The top bar's suite mark is the small drawing, `web/halite-mark.svg` from the design's
 *   working marks, inlined at 24 px in one colour (`--site-mark-ink`, site.css), so it follows the
 *   system's appearance without a second file.
 * - An app's section shows its colour art (`svg/<app>-icon.svg` and `-dark.svg`) at 64 px.
 */
export function SuiteMark() {
  return (
    <svg className={styles.bar} viewBox="27 27 54 54" width="24" height="24" aria-hidden="true" focusable="false">
      <path className={styles.ink} fillRule="nonzero" d="M54.000 28.887L73.249 40.000L54.000 51.113L34.751 40.000ZM56.500 55.443L75.749 44.330L75.749 66.557L56.500 77.670ZM32.251 44.330L51.500 55.443L51.500 77.670L32.251 66.557Z" />
    </svg>
  );
}

export function AppMark({ app }: { app: "vault" }) {
  return (
    <picture className={styles.picture}>
      <source srcSet={`/marks/${app}-icon-dark.svg`} media="(prefers-color-scheme: dark)" />
      <img className={cx(styles.mark, styles.section)} src={`/marks/${app}-icon.svg`} alt="" width={64} height={64} />
    </picture>
  );
}
