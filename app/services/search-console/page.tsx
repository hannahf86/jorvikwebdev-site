/* ===== PAGE: search-console service (route: /services/search-console) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("search-console")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/search-console",
});

export default function SearchConsoleServicePage() {
  return <ServicePage pkg={PKG} />;
}
