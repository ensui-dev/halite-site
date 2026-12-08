const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** True for a real `YYYY-MM-DD` date (not a placeholder). */
export function isIsoDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.getUTCDate() === Number(m[3]);
}

/** "2026-12-07" → "7 December 2026" (site.md §4 writing rule 7: dates in full). */
export function formatDate(iso: string): string {
  if (!isIsoDate(iso)) throw new Error(`not a YYYY-MM-DD date: ${iso}`);
  const d = new Date(`${iso}T00:00:00Z`);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
