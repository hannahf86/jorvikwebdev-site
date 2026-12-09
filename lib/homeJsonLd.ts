/* =============================================================================
   Homepage JSON-LD - a @graph describing the business (ProfessionalService),
   the website (WebSite) and the founder (Person, Hannah Feehan -> hfdesign.co.uk).
   The offer catalogue is generated from SERVICE_PACKAGES (lib/services.ts) so it
   always matches the live service pages and prices. Reviews/rating are the real
   client testimonials shown in the Reviews section.
   ============================================================================= */

import { SITE } from "./site";
import { SERVICE_PACKAGES, type ServicePackage } from "./services";

const ORG_ID = `${SITE.url}/#jorvik`;
const PERSON_ID = `${SITE.url}/#hannah`;
const WEBSITE_ID = `${SITE.url}/#website`;

/** Starting price as a bare number, or null for "Get in touch". */
function priceGBP(p: ServicePackage): string | null {
  const m = p.price.match(/£([\d,]+)/);
  return m ? m[1].replace(/,/g, "") : null;
}

const offers = SERVICE_PACKAGES.map((p) => {
  const price = priceGBP(p);
  const description = p.priceNote === "paid monthly" ? `${p.intro} (${p.price} per month)` : p.intro;
  return {
    "@type": "Offer",
    ...(price ? { price, priceCurrency: "GBP" } : {}),
    itemOffered: {
      "@type": "Service",
      name: p.name,
      description,
      serviceType: p.category,
      url: `${SITE.url}/services/${p.slug}`,
      provider: { "@id": ORG_ID },
    },
  };
});

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE.url}/`,
      name: SITE.name,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": ORG_ID,
      name: SITE.name,
      description:
        "Independent York-based UX engineer. I design and build websites, web apps, e-commerce stores and bespoke software for small businesses across the UK, on Shopify, Wix, Webflow and custom builds. No jargon, no surprise invoices.",
      url: `${SITE.url}/`,
      email: SITE.email,
      image: `${SITE.url}${SITE.ogImage}`,
      logo: `${SITE.url}/images/Logo.svg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "York",
        addressRegion: "North Yorkshire",
        addressCountry: "GB",
      },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      priceRange: "££",
      founder: { "@id": PERSON_ID },
      sameAs: [SITE.developerPortfolio, SITE.googleBusinessProfile],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Jorvik Web Dev services",
        itemListElement: offers,
      },
      aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount: "4" },
      review: [
        { "@type": "Review", author: { "@type": "Person", name: "Emily" }, reviewRating: { "@type": "Rating", ratingValue: "5" }, reviewBody: "Hannah is so lovely to work with and really knows what she is talking about. She goes above and beyond with what you ask of her and I have definitely seen an improvement since her services." },
        { "@type": "Review", author: { "@type": "Person", name: "Simon" }, reviewRating: { "@type": "Rating", ratingValue: "5" }, reviewBody: "Hannah was so lovely to work with and really helped to improve our website. She is very knowledgeable and was very happy to help me learn a few things along the way. We have definitely seen an improvement with our response to the website. I will definitely be using Hannah again!" },
        { "@type": "Review", author: { "@type": "Person", name: "Paul" }, reviewRating: { "@type": "Rating", ratingValue: "5" }, reviewBody: "Efficient, professional, friendly and all at a reasonable price. Hannah was very easy to work with and did exactly what was required." },
        { "@type": "Review", author: { "@type": "Person", name: "Mike" }, reviewRating: { "@type": "Rating", ratingValue: "5" }, reviewBody: "Thanks for help with my new website from start to finish. Hannah was really helpful and made the whole process really easy… would highly recommend." },
      ],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Hannah Feehan",
      jobTitle: "UX Engineer",
      worksFor: { "@id": ORG_ID },
      url: SITE.developerPortfolio,
      sameAs: [SITE.developerPortfolio],
      image: `${SITE.url}/images/hannah-portrait.jpg`,
    },
  ],
};
