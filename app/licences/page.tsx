import { APP_STORE_BADGE } from "@/components/app-store-badge";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Licences",
  description: "The fonts and marks this website uses, and their licences.",
  path: "/licences",
});

const ATKINSON = "https://github.com/googlefonts/atkinson-hyperlegible-next";

/**
 * Fonts, icons and the App Store badge used by this website (site.md §1; foundations/licences.md).
 * Only what the site ships: the badge appears once its artwork is added.
 */
export default function Licences() {
  return (
    <>
      <h1 className="title-page">Licences</h1>

      <h2 className="title-section">Atkinson Hyperlegible Next</h2>
      <p>
        <a href="/licences/OFL.txt">SIL Open Font License 1.1</a>. Source:{" "}
        <a href={ATKINSON}>{ATKINSON}</a>
      </p>

      <h2 className="title-section">The Halite and Halite Vault marks</h2>
      <p>
        Letters from Atkinson Hyperlegible Next, outlined. <a href="/licences/OFL.txt">SIL Open Font License 1.1</a>.
      </p>

      {APP_STORE_BADGE ? (
        <>
          <h2 className="title-section">Download on the App Store badge</h2>
          <p>
            Apple's artwork, used as{" "}
            <a href="https://developer.apple.com/app-store/marketing/guidelines/">Apple's App Store marketing guidelines</a> say. App
            Store and the Apple logo are trademarks of Apple Inc.
          </p>
        </>
      ) : null}
    </>
  );
}
