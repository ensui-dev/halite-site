import { PolicyPage } from "@/components/policy";
import { VAULT_POLICY, VAULT_POLICY_DESCRIPTION } from "@/content/privacy/vault";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Halite Vault privacy policy",
  description: VAULT_POLICY_DESCRIPTION,
  path: "/privacy/vault",
});

/** App Store Connect's "Privacy Policy URL" (site.md §1): this address never changes. */
export default function VaultPolicy() {
  return <PolicyPage history={VAULT_POLICY} />;
}
