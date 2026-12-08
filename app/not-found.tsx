import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "There's nothing at this address · Halite" } };

/** The suite's not-found page (site.md §1). Cloudflare serves it for any unknown address. */
export default function NotFound() {
  return (
    <>
      <h1 className="title-page">There's nothing at this address.</h1>
      <p>
        <a href="/">Go to halite.sh</a>
      </p>
    </>
  );
}
