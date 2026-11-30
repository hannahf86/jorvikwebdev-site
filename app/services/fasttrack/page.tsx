/* ===== PAGE: fasttrack service (route: /services/fasttrack) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("fasttrack")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/fasttrack",
});

export default function FasttrackServicePage() {
  return <ServicePage pkg={PKG} />;
}
