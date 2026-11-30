/* ===== PAGE: grow service (route: /services/grow) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("grow")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/grow",
});

export default function GrowServicePage() {
  return <ServicePage pkg={PKG} />;
}
