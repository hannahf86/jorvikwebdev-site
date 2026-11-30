/* ===== PAGE: brochure service (route: /services/brochure) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("brochure")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/brochure",
});

export default function BrochureServicePage() {
  return <ServicePage pkg={PKG} />;
}
