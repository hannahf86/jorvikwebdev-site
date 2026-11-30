/* ===== PAGE: custom service (route: /services/custom) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("custom")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/custom",
});

export default function CustomServicePage() {
  return <ServicePage pkg={PKG} />;
}
