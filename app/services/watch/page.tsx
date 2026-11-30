/* ===== PAGE: watch service (route: /services/watch) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("watch")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/watch",
});

export default function WatchServicePage() {
  return <ServicePage pkg={PKG} />;
}
