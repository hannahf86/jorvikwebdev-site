/* ===== PAGE: ux-deep-dive service (route: /services/ux-deep-dive) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("ux-deep-dive")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/ux-deep-dive",
});

export default function UxDeepDiveServicePage() {
  return <ServicePage pkg={PKG} />;
}
