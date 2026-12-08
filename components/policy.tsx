import type { ReactNode } from "react";
import { DateText } from "./date-text";
import styles from "./policy.module.css";

/**
 * A privacy policy in the fixed template (site.md §4): h1, the meta line, "In short", "On this
 * page", then h2 sections with fixed ids in a fixed order. A section that doesn't apply says so in
 * one line rather than disappearing, so policies stay comparable across apps.
 */
export type Policy = {
  /** "<App> privacy policy". */
  title: string;
  /** "Halite Vault for iPhone". */
  appliesTo: string;
  /** The "In short" panel: 3 to 5 sentences, each true on its own. */
  summary: ReactNode;
  /** "What <app> keeps, and where". */
  whatItKeeps: { heading: string; body: ReactNode };
  whatWeReceive: ReactNode;
  others: ReactNode;
  /** One section per feature that moves data (Backups, AutoFill, Sync…), in this order. */
  specific: { id: string; heading: string; body: ReactNode }[];
  deleting: ReactNode;
  rights: ReactNode;
  changes: ReactNode;
  contact: ReactNode;
};

/** One published version of a policy. Its dated address is `<current address>/<lastChanged>`. */
export type PolicyVersion = { lastChanged: string; policy: Policy };

/**
 * A policy's versions: the current one, shown at the policy's address, and the earlier ones, each
 * at its own dated address, newest first. To publish a change: move the current version into
 * `earlier`, put the new one in `current`, and add `app/privacy/<app>/[date]/page.tsx` that renders
 * `<PolicyPage … archived />` for each earlier version (generateStaticParams from `earlier`).
 */
export type PolicyHistory = { address: string; current: PolicyVersion; earlier: PolicyVersion[] };

export const FIXED_BEFORE = [
  { id: "summary", heading: "In short" },
  { id: "what-it-keeps", heading: null },
  { id: "what-we-receive", heading: "What we receive" },
  { id: "others", heading: "Other companies" },
] as const;

export const FIXED_AFTER = [
  { id: "deleting", heading: "Deleting your data" },
  { id: "rights", heading: "Your rights" },
  { id: "changes", heading: "Changes to this policy" },
  { id: "contact", heading: "Who's responsible and how to reach them" },
] as const;

const FIXED_IDS: ReadonlySet<string> = new Set([...FIXED_BEFORE, ...FIXED_AFTER].map((s) => s.id));

/** The sections in the template's fixed order (site.md §4, "Fixed sections, in order"). */
export function policySections(policy: Policy): { id: string; heading: string; body: ReactNode }[] {
  for (const s of policy.specific) {
    if (FIXED_IDS.has(s.id) || s.id === "earlier-versions" || s.id === "on-this-page") throw new Error(`a feature section can't use a fixed id: ${s.id}`);
  }
  return [
    { id: "what-it-keeps", heading: policy.whatItKeeps.heading, body: policy.whatItKeeps.body },
    { id: "what-we-receive", heading: "What we receive", body: policy.whatWeReceive },
    { id: "others", heading: "Other companies", body: policy.others },
    ...policy.specific,
    { id: "deleting", heading: "Deleting your data", body: policy.deleting },
    { id: "rights", heading: "Your rights", body: policy.rights },
    { id: "changes", heading: "Changes to this policy", body: policy.changes },
    { id: "contact", heading: "Who's responsible and how to reach them", body: policy.contact },
  ];
}

export function versionAddress(history: PolicyHistory, version: PolicyVersion): string {
  return `${history.address}/${version.lastChanged}`;
}

/**
 * Renders the current version, or with `archived` an earlier one, which then opens with "This is
 * the policy as it was from … to …. [Read the current policy]" (site.md §4).
 */
export function PolicyPage({ history, version = history.current }: { history: PolicyHistory; version?: PolicyVersion }) {
  const { policy } = version;
  const sections = policySections(policy);
  const archivedIndex = history.earlier.indexOf(version);
  // An earlier version ran until the next newer one replaced it.
  const replacedBy = archivedIndex === 0 ? history.current : history.earlier[archivedIndex - 1];
  const isCurrent = archivedIndex === -1;
  return (
    <article className={styles.policy}>
      {!isCurrent && replacedBy ? (
        <p className={styles.archived}>
          This is the policy as it was from <DateText value={version.lastChanged} /> to <DateText value={replacedBy.lastChanged} />.{" "}
          <a href={history.address}>Read the current policy</a>
        </p>
      ) : null}
      <h1 className="title-page">{policy.title}</h1>
      <p className={styles.meta}>
        Last changed <DateText value={version.lastChanged} /> · Applies to: {policy.appliesTo}
        {isCurrent && history.earlier.length > 0 ? (
          <>
            {" · "}
            <a href="#earlier-versions">Earlier versions</a>
          </>
        ) : null}
      </p>
      <section className={styles.summary} aria-labelledby="summary">
        <h2 id="summary" className="title-section">
          In short
        </h2>
        {policy.summary}
      </section>
      <nav className={styles.toc} aria-labelledby="on-this-page">
        <h2 id="on-this-page" className="title-section">
          On this page
        </h2>
        <ol>
          <li>
            <a href="#summary">In short</a>
          </li>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.heading}</a>
            </li>
          ))}
          {isCurrent && history.earlier.length > 0 ? (
            <li>
              <a href="#earlier-versions">Earlier versions</a>
            </li>
          ) : null}
        </ol>
      </nav>
      {sections.map((s) => (
        <section key={s.id} className={styles.section} aria-labelledby={s.id}>
          <h2 id={s.id} className="title-section">
            {s.heading}
          </h2>
          {s.body}
        </section>
      ))}
      {isCurrent && history.earlier.length > 0 ? (
        <section className={styles.section} aria-labelledby="earlier-versions">
          <h2 id="earlier-versions" className="title-section">
            Earlier versions
          </h2>
          <ul>
            {history.earlier.map((v) => (
              <li key={v.lastChanged}>
                <a href={versionAddress(history, v)}>
                  {policy.title}, <DateText value={v.lastChanged} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
