/* ===== PAGE: maintain service (route: /services/maintain) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("maintain")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/maintain",
});

export default function MaintainServicePage() {
  return <ServicePage pkg={PKG} />;
}
