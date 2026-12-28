/* ===== PAGE: google-business-profile service (route: /services/google-business-profile) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("google-business-profile")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/google-business-profile",
});

export default function GoogleBusinessProfileServicePage() {
  return <ServicePage pkg={PKG} />;
}
