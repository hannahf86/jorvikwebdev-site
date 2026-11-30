/* ===== PAGE: keyword-research service (route: /services/keyword-research) ===== */

import { pageMetadata } from "@/lib/seo";
import { getPackage } from "@/lib/services";
import { ServicePage } from "@/components/sections/services/ServicePage";

const PKG = getPackage("keyword-research")!;

export const metadata = pageMetadata({
  title: PKG.metaTitle,
  description: PKG.metaDescription,
  path: "/services/keyword-research",
});

export default function KeywordResearchServicePage() {
  return <ServicePage pkg={PKG} />;
}
