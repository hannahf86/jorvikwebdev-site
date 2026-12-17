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

/** Build a FAQPage from visible question/answer pairs. */
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/**
 * Build a CreativeWork node for a case study, authored by Hannah and about the
 * app it describes. Author/creator are inlined (not @id references) so the node
 * is self-contained on a page that doesn't carry the homepage @graph.
 */
export function creativeWorkJsonLd(cw: {
  name: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  keywords: string[];
  about: { name: string; description: string; applicationCategory: string };
}) {
  const hannah = {
    "@type": "Person",
    name: "Hannah Feehan",
    jobTitle: "UX Engineer",
    url: SITE.developerPortfolio,
  };
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: cw.name,
    headline: cw.name,
    url: `${SITE.url}${cw.path}`,
    description: cw.description,
    datePublished: cw.datePublished,
    inLanguage: "en",
    image: `${SITE.url}${cw.image}`,
    keywords: cw.keywords.join(", "),
    author: hannah,
    creator: hannah,
    publisher: { "@type": "Organization", name: SITE.name, url: `${SITE.url}/` },
    about: {
      "@type": "SoftwareApplication",
      name: cw.about.name,
      description: cw.about.description,
      applicationCategory: cw.about.applicationCategory,
      operatingSystem: "Web",
    },
  };
}

/**
 * Build a Service node for a landing page. The provider references the homepage
 * ProfessionalService entity by @id so the whole site describes one business
 * rather than duplicating the organisation. No address or review markup here.
 */
export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: `${SITE.url}${opts.path}`,
    inLanguage: "en",
    provider: {
      "@type": ["ProfessionalService", "Organization"],
      "@id": `${SITE.url}/#jorvik`,
      name: SITE.name,
      url: `${SITE.url}/`,
    },
    areaServed: [
      { "@type": "City", name: "York" },
      { "@type": "Country", name: "United Kingdom" },
    ],
  };
}
