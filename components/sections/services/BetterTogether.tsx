/* =============================================================================
   COMPONENT: BetterTogether - the £245 "Search Console + Google Business
   Profile" bundle offer. Shown on both SEO-visibility service pages; links to
   the partner page. It's an offer on these two pages, not a service of its own.
   ============================================================================= */

import Link from "next/link";
import { getPackage } from "@/lib/services";

export function BetterTogether({ partnerSlug }: { partnerSlug: string }) {
  const partner = getPackage(partnerSlug);
  if (!partner) return null;
  return (
    <section className="blog-sec-02">
      <div className="wrap">
        <div className="svc-bundle">
          <div className="eyebrow">Better together</div>
          <h2 className="sec-title">
            Save £45 on <span className="hl-green">both together</span>
          </h2>
          <p className="sec-intro">
            Search Console looks after your website in Google&apos;s results. Your Business Profile looks
            after how you appear on Google Maps and in local results. Have both done together for{" "}
            <strong>£245</strong> and save £45. This covers a profile that already exists and that you
            can get into.
          </p>
          <Link href={`/services/${partner.slug}`} className="link-6 svc-bundle-link">
            See {partner.name} →
          </Link>
        </div>
      </div>
    </section>
  );
}
