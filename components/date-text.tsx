import { formatDate, isIsoDate } from "@/lib/dates";

/**
 * A date in full ("7 December 2026") in a `<time>`. A placeholder (a build before the release
 * date is set in site.config.ts) shows as it is, so it's easy to spot; a release build refuses it.
 */
export function DateText({ value }: { value: string }) {
  if (!isIsoDate(value)) return <>{value}</>;
  return <time dateTime={value}>{formatDate(value)}</time>;
}
