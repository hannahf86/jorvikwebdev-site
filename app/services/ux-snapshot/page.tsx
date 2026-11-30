/* ===== PAGE: ux-snapshot service (route: /services/ux-snapshot) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("ux-snapshot")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/ux-snapshot",
});

export default function UxSnapshotServicePage() {
  return <ServicePage pkg={PKG} />;
}
