/* ===== PAGE: seo-repair service (route: /services/seo-repair) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("seo-repair")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/seo-repair",
});

export default function SeoRepairServicePage() {
  return <ServicePage pkg={PKG} />;
}
