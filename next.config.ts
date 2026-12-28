import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old /policies/* pages were removed; 301 them to the canonical /legal/* pages.
    return [
      { source: "/policies/privacy-policy", destination: "/legal/privacy-policy", permanent: true },
      { source: "/policies/cookie-policy", destination: "/legal/cookie-policy-jorvik-web-dev", permanent: true },
      { source: "/policies/terms-and-conditions", destination: "/legal/terms-conditions-jorvik-web-dev", permanent: true },
      // The Custom package was split into dedicated e-commerce, app and automation
      // pages; 301 the old URL to app development so links and rankings aren't lost.
      { source: "/services/custom", destination: "/app-development", permanent: true },
      // Old Webflow URLs still crawled by Google (from the Search Console 404
      // report); 301 each to its current equivalent so links and any ranking
      // signal aren't lost.
      { source: "/legal", destination: "/legal/privacy-policy", permanent: true },
      { source: "/blog", destination: "/tips-tricks", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/about-jorvik-web-dev", destination: "/#about", permanent: true },
      { source: "/services/seo-packages", destination: "/services/seo-repair", permanent: true },
      { source: "/free-seo-audit-report-jorvik-web-dev", destination: "/services/seo-repair", permanent: true },
      // Short link for the printed March-offer flyer. Not permanent (campaign
      // specific) and tags the visit as print/flyer traffic. Google Ads sends
      // its own gclid + UTM straight to /march-website-offer, so it never passes
      // through here.
      {
        source: "/march",
        destination: "/march-website-offer?utm_source=flyer&utm_medium=print&utm_campaign=march_offer",
        permanent: false,
      },
    ];
  },
  async headers() {
    // Keep non-canonical hosts out of Google's index so www.jorvikweb.dev is
    // the only indexable version and can't be reported as a duplicate. This
    // targets the *.vercel.app deployment URL (and preview deploys); the
    // canonical host www.jorvikweb.dev never matches, so the live site is
    // unaffected.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
