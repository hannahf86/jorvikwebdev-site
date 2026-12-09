/* =============================================================================
   JSON-LD helpers for nested pages (breadcrumbs, etc.).
   ============================================================================= */

import { SITE } from "./site";

/** Build a BreadcrumbList from an ordered list of { name, path } crumbs. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}
