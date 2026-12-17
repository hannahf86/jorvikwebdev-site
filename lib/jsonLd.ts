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
  /** Starting price as a bare number string, e.g. "495". Adds an Offer when set. */
  price?: string;
  priceCurrency?: string;
}) {
  const node: Record<string, unknown> = {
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
      // Minimal address (no street) so each page's provider is a valid
      // LocalBusiness node standalone; matches the homepage org.
      address: {
        "@type": "PostalAddress",
        addressLocality: "York",
        addressRegion: "North Yorkshire",
        addressCountry: "GB",
      },
    },
    areaServed: [
      { "@type": "City", name: "York" },
      { "@type": "Country", name: "United Kingdom" },
    ],
  };
  if (opts.price) {
    node.offers = {
      "@type": "Offer",
      price: opts.price,
      priceCurrency: opts.priceCurrency ?? "GBP",
      url: `${SITE.url}${opts.path}`,
    };
  }
  return node;
}

/**
 * Build a BlogPosting/NewsArticle node for an article page. Author is Hannah,
 * publisher is Jorvik Web Dev. datePublished is optional: the evergreen blog
 * posts carry no date, while the news posts pass their real publish date.
 */
export function articleJsonLd(a: {
  type?: "BlogPosting" | "NewsArticle";
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished?: string;
}) {
  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": a.type ?? "BlogPosting",
    headline: a.headline,
    description: a.description,
    image: `${SITE.url}${a.image}`,
    url: `${SITE.url}${a.path}`,
    mainEntityOfPage: `${SITE.url}${a.path}`,
    inLanguage: "en",
    author: { "@type": "Person", name: "Hannah Feehan", url: SITE.developerPortfolio },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: { "@type": "ImageObject", url: `${SITE.url}/images/Logo.svg` },
    },
  };
  if (a.datePublished) node.datePublished = a.datePublished;
  return node;
}
