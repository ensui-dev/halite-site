import { cx } from "@/lib/cx";
import styles from "./mark.module.css";

/**
 * An app's mark (the working marks, D25), light or dark by the system's appearance. Decorative:
 * the app's name always sits beside it, so the image has empty alt text.
 */
export function Mark({ app, size }: { app: "halite" | "vault"; size: "bar" | "section" }) {
  const px = size === "bar" ? 32 : 64;
  return (
    <picture className={styles.picture}>
      <source srcSet={`/marks/${app}-icon-dark.svg`} media="(prefers-color-scheme: dark)" />
      <img className={cx(styles.mark, styles[size])} src={`/marks/${app}-icon.svg`} alt="" width={px} height={px} />
    </picture>
  );
}
