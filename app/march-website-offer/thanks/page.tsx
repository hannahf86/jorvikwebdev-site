import "@/styles/vendor/pages/march-website-offer.css";

/* =============================================================================
   PAGE: March offer thank-you  (/march-website-offer/thanks)
   Shown after a successful enquiry. noindex. Confirms the message landed and
   offers to book a chat.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { BookChatLink } from "@/components/march/BookChatLink";

export const metadata = {
  ...pageMetadata({
    title: "Thanks, your enquiry is in | Jorvik Web Dev",
    description: "Thanks for asking about a March website place. I'll be in touch soon.",
    path: "/march-website-offer/thanks",
  }),
  robots: { index: false, follow: false },
};

export default function MarchThanksPage() {
  return (
    <>
      <header className="mo-header">
        <Link href="/" className="mo-header-logo" aria-label="Jorvik Web Dev home">
          <img src="/images/Logo-white-bg.webp" alt="Jorvik Web Dev logo" width={44} height={44} />
        </Link>
        <Link href="/march-website-offer" className="mo-header-cta">Back to the offer</Link>
      </header>

      <section className="mo-thanks">
        <div className="mo-thanks-badge" aria-hidden="true">✓</div>
        <h1 className="mo-h2">Thanks, that&apos;s with me</h1>
        <p className="mo-lead" style={{ margin: "0 auto 1.75rem" }}>
          I&apos;ve got your enquiry about a March place and I&apos;ll be in touch soon, usually within a
          couple of working days. If you&apos;d like to talk it through sooner, grab a free chat in my
          calendar below.
        </p>
        <BookChatLink className="mo-btn">Book a free chat →</BookChatLink>
      </section>
    </>
  );
}
