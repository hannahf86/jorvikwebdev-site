/* =============================================================================
   COMPONENT: TipsOutro — shared closing band for Tips & Tricks articles.
   Renders the newsletter CTA plus the "do it for you?" call to action, so every
   article ends the same way. `sub` overrides the CTA sub-line per article.
   ============================================================================= */

import Link from "next/link";
import { NewsletterCta } from "@/components/sections/home/NewsletterCta";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export function TipsOutro({ sub }: { sub?: string }) {
  return (
    <>
      <NewsletterCta />
      <section className="tt-cta">
        <div className="tt-wrap">
          <div className="tt-cta-inner">
            <h2 className="tt-cta-title">
              Want someone to just <span className="tt-cta-hl">do it for you?</span>
            </h2>
            <p className="tt-cta-sub">
              {sub ??
                "Reading about UX and accessibility is one thing. Having it sorted while you focus on running your business is another. That's what I'm here for."}
            </p>
            <div className="tt-cta-row">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={CALENDLY}
                className="tt-cta-btn"
              >
                Book a free chat →
              </a>
              <Link href="/resources" className="tt-cta-btn tt-cta-btn-ghost">
                Grab a free resource
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
