import { PolicyPage } from "@/components/policy";
import { WEBSITE_POLICY, WEBSITE_POLICY_DESCRIPTION } from "@/content/privacy/website";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "This website's privacy policy",
  description: WEBSITE_POLICY_DESCRIPTION,
  path: "/privacy/website",
});

export default function WebsitePolicy() {
  return <PolicyPage history={WEBSITE_POLICY} />;
}
