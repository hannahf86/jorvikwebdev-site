/* =============================================================================
   SITE CONSTANTS - single source of truth for site-wide values.
   Pull shared strings/URLs from here instead of hardcoding them per component.
   ============================================================================= */

export const SITE = {
  name: "Jorvik Web Dev",
  /** Canonical host - www (the apex 308-redirects to www on the live site). */
  url: "https://www.jorvikweb.dev",
  defaultTitle: "Web Design & Digital Solutions in York | Jorvik Web Dev",
  defaultDescription:
    "York-based UX engineer building websites, web apps and bespoke software for UK small businesses. Shopify, Wix, Webflow and custom builds. No jargon, no surprises.",
  /** Public-facing email (standardised to .dev - the old site had a stray .co.uk in some JSON-LD). */
  email: "hello@jorvikweb.dev",
  /** Where contact-form submissions are emailed. */
  contactInbox: "hannah@jorvikweb.dev",
  /** Default social share image (og:image / twitter:image). */
  ogImage: "/images/JWD-Nav-Cover-1.png",
  calendly: "https://calendly.com/hannah-jwd/30min",
  developerPortfolio: "https://hfdesign.co.uk",
  /** Google Business Profile (used in schema sameAs + footer). */
  googleBusinessProfile: "https://maps.app.goo.gl/AFr8HPGZP2DKhbMt8",
} as const;

/** Primary mega-menu links (was absolute https://jorvikweb.dev/#… on Webflow -
 *  converted to root-relative so they work on any deploy domain). */
export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Why JWD", href: "/#why" },
  { label: "How It Works", href: "/#process" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Latest News", href: "/latest-news" },
  { label: "App Development", href: "/app-development" },
  { label: "E-commerce", href: "/ecommerce" },
  { label: "Automation", href: "/automation" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Get In Touch", href: "/#contact" },
] as const;

/** Secondary "card" links in the mega-menu. */
export const NAV_CARD_LINKS = [
  { label: "Resources", href: "/resources", className: "spark-large-card-link-2" },
  { label: "Tips & Tricks", href: "/tips-tricks", className: "spark-large-card-link-1 is-2" },
] as const;

/** Footer links - left column (contact + site). */
export const FOOTER_LINKS_MAIN = [
  { label: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Services", href: "/#services" },
  { label: "E-commerce", href: "/ecommerce" },
  { label: "App Development", href: "/app-development" },
  { label: "Automation", href: "/automation" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Find me on Google", href: SITE.googleBusinessProfile, external: true },
  { label: "Developer portfolio", href: SITE.developerPortfolio, external: true },
] as const;

/** Footer links - right column (legal). */
export const FOOTER_LINKS_LEGAL = [
  { label: "Privacy Policy", href: "/legal/privacy-policy" },
  { label: "Cookie Policy", href: "/legal/cookie-policy-jorvik-web-dev" },
  { label: "Terms & Conditions", href: "/legal/terms-conditions-jorvik-web-dev" },
] as const;
