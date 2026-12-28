/* =============================================================================
   sitemap.xml - canonical, indexable URLs only (apex host). The /policies/*
   pages are omitted: they canonicalize to their richer /legal/* equivalents.
   ============================================================================= */

import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PATHS = [
  "/",
  "/web-design-york",
  "/find-my-web-design-service",
  "/latest-news",
  "/app-development",
  "/ecommerce",
  "/automation",
  "/portfolio",
  "/work/mirian",
  "/work/jwd-portal",
  "/resources",
  "/tips-tricks",
  "/services/fasttrack",
  "/services/brochure",
  "/services/ux-snapshot",
  "/services/ux-deep-dive",
  "/services/seo-repair",
  "/services/search-console",
  "/services/google-business-profile",
  "/services/keyword-research",
  "/services/watch",
  "/services/maintain",
  "/services/grow",
  "/blog/ux-design-for-small-business-owners",
  "/blog/website-accessibility-checklist",
  "/blog/website-colour-contrast-readable-text",
  "/blog/mobile-friendly-website-tips",
  "/blog/contact-form-best-practices",
  "/blog/app-vs-website-small-business",
  "/blog/zapier-automations-for-small-business",
  "/blog/how-to-find-a-web-designer-in-york",
  "/blog/how-much-does-a-website-cost-in-york",
  "/blog/website-builder-vs-web-designer-york",
  "/blog/freelance-web-designer-vs-agency-york",
  "/blog/can-ai-build-my-website",
  "/blog/webflow-vs-wix-vs-shopify-york",
  "/news/lx-foundry-experience-day-patch-york",
  "/news/webflow-editor-changes",
  "/news/why-i-built-my-own-client-portal",
  "/news/mirian-building-a-debt-tracker-for-the-worst-day",
  "/news/busy-winter-ahead-grow-web-engine",
  "/legal/privacy-policy",
  "/legal/terms-conditions-jorvik-web-dev",
  "/legal/cookie-policy-jorvik-web-dev",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({
    url: `${SITE.url}${p === "/" ? "" : p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
