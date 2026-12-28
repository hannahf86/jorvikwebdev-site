import "@/styles/vendor/pages/march-website-offer.css";

/* =============================================================================
   PAGE: March website offer  (/march-website-offer)
   A standalone landing page for the limited March 2027 FastTrack + Maintain
   offer, for Google Ads and a printed flyer. noindex (it must not compete with
   /web-design-york). Slim header (the global nav bows out on this route), the
   nine brief sections, and a single OFFER config (lib/marchOffer.ts) for every
   number. Reviews are reused word for word from the homepage component.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { MARCH_OFFER as O } from "@/lib/marchOffer";
import { Reviews } from "@/components/sections/home/Reviews";
import { MarchEnquiryForm } from "@/components/forms/MarchEnquiryForm";
import { BookChatLink } from "@/components/march/BookChatLink";

export const metadata = {
  ...pageMetadata({
    title: "A new website for your York business, built this March | Jorvik Web Dev",
    description:
      "A limited March offer: a 5-page FastTrack website plus a care plan, from £245 to book. Four York businesses, live in March. Hosting included, you own your domain.",
    path: "/march-website-offer",
  }),
  robots: { index: false, follow: false },
};

export default function MarchWebsiteOfferPage() {
  return (
    <>
      {/* Slim header: logo + one button, no full navigation. */}
      <header className="mo-header">
        <Link href="/" className="mo-header-logo" aria-label="Jorvik Web Dev home">
          <img src="/images/Logo-white-bg.webp" alt="Jorvik Web Dev logo" width={44} height={44} />
        </Link>
        <a href="#enquiry" className="mo-header-cta">Ask about a March place</a>
      </header>

      {/* 1. Hero ------------------------------------------------------------ */}
      <section className="tt-hero mo-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">March offer · {O.places} places</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">A new website for</span>
            <span className="tt-hw tt-hw-g">your York business,</span>
            <span className="tt-hw tt-hw-t">built this March</span>
          </h1>
          <p className="tt-hero-sub">
            {O.places} York businesses, live in March. A FastTrack website from £{O.fastTrackPrice},
            plus the Maintain care plan at £{O.maintainMonthly} a month for {O.maintainMonths} months:
            £{O.totalSixMonths} in total, paid £{O.payToBook} to book and £{O.payAtLaunch} at launch.
            Hosting is included while you&apos;re on a care plan, and you own your domain.
          </p>
          <div className="mo-hero-actions">
            <a href="#enquiry" className="mo-btn">Ask about a March place →</a>
            <BookChatLink className="mo-btn-ghost">Book a free chat →</BookChatLink>
          </div>
          <p className="mo-places">{O.placesLeft} of {O.places} March places left</p>
        </div>
      </section>

      {/* 2. What you get --------------------------------------------------- */}
      <section className="mo-sec">
        <div className="mo-wrap">
          <div className="mo-eyebrow">What you get</div>
          <h2 className="mo-h2">A proper website, <span className="hl">looked after</span></h2>
          <p className="mo-lead">
            A FastTrack website of up to {O.maxPages} pages, with the Maintain care plan included for the
            first {O.maintainMonths} months so it stays monitored, secure and up to date from day one.
          </p>
          <div className="mo-cols">
            <div className="mo-card">
              <h3>Your FastTrack website (£{O.fastTrackPrice})</h3>
              <ul className="mo-list">
                <li>Up to {O.maxPages} pages, designed around what your customers need</li>
                <li>On-page and technical SEO, built in from day one</li>
                <li>Images resized and optimised so pages load quickly</li>
                <li>One contact form, straight to your inbox</li>
                <li>Live in {O.buildTime}</li>
              </ul>
            </div>
            <div className="mo-card">
              <h3>Maintain care plan (£{O.maintainMonthly}/mo, included)</h3>
              <ul className="mo-list">
                <li>Uptime and security monitoring, and updates</li>
                <li>One hour of small changes a month, done for you</li>
                <li>A short monthly summary of what was done</li>
                <li>Hosting included while you&apos;re on the plan</li>
              </ul>
            </div>
          </div>
          <p className="mo-lead" style={{ marginTop: "1.5rem" }}>
            You supply the words, images, logo, colours and fonts. Need a logo? I can design a simple one
            as an optional extra for £{O.logoAddonPrice} (one idea, one round of changes). The build
            includes {O.changeRounds} round of changes before launch.
          </p>
        </div>
      </section>

      {/* 3. What it costs -------------------------------------------------- */}
      <section className="mo-sec mo-sec-alt">
        <div className="mo-wrap">
          <div className="mo-eyebrow">What it costs</div>
          <h2 className="mo-h2">Everything, <span className="hl">in plain numbers</span></h2>
          <p className="mo-lead">No small print. Here is the whole cost over the first six months.</p>
          <div className="mo-price">
            <div className="mo-price-total">
              £{O.totalSixMonths}
              <small>total over {O.maintainMonths} months, plus your domain</small>
            </div>
            <ul className="mo-price-rows">
              <li>
                <span>FastTrack website (up to {O.maxPages} pages)</span>
                <span className="mo-price-amt">£{O.fastTrackPrice}</span>
              </li>
              <li>
                <span>Maintain care plan, £{O.maintainMonthly} x {O.maintainMonths} months</span>
                <span className="mo-price-amt">£{O.maintainMonthly * O.maintainMonths}</span>
              </li>
            </ul>
            <p className="mo-price-pay">
              Paid £{O.payToBook} to book your place, then £{O.payAtLaunch} when your site goes live.
            </p>
            <p className="mo-price-note">
              Hosting is included while you&apos;re on a care plan. Your domain name is not included: you
              buy and own it yourself, and pay for it separately (usually around £10 to £30 a year). A
              simple logo is an optional £{O.logoAddonPrice} extra.
            </p>
          </div>
        </div>
      </section>

      {/* 4. How it works --------------------------------------------------- */}
      <section className="mo-sec">
        <div className="mo-wrap">
          <div className="mo-eyebrow">How it works</div>
          <h2 className="mo-h2">Five steps <span className="hl">to launch</span></h2>
          <ol className="mo-steps">
            <li><strong>Chat.</strong> A free, no-pressure call to check the offer fits your business.</li>
            <li><strong>Book.</strong> Pay £{O.payToBook} to hold one of the {O.places} March places.</li>
            <li><strong>Send your content.</strong> Your words and images, with a clear list of what each page needs.</li>
            <li><strong>I build.</strong> Your site comes together, with {O.changeRounds} round of changes before launch.</li>
            <li><strong>You launch.</strong> It goes live, you pay the remaining £{O.payAtLaunch}, and I show you how it works.</li>
          </ol>
        </div>
      </section>

      {/* 5. Examples ------------------------------------------------------- */}
      <section className="mo-sec mo-sec-alt">
        <div className="mo-wrap">
          <div className="mo-eyebrow">Examples</div>
          <h2 className="mo-h2">Recent <span className="hl">client sites</span></h2>
          <p className="mo-lead">Real small business websites I&apos;ve designed and built.</p>
          <div className="mo-examples">
            <div className="mo-example">
              <img src="/images/project-feel-good-menopause.webp" alt="Feel Good Menopause website designed by Jorvik Web Dev" loading="lazy" />
              <div className="mo-example-cap"><strong>Feel Good Menopause</strong><span>Health and wellbeing</span></div>
            </div>
            <div className="mo-example">
              <img src="/images/reel-ninefold-1100.webp" alt="Ninefold gin distillery website designed by Jorvik Web Dev" loading="lazy" />
              <div className="mo-example-cap"><strong>Ninefold</strong><span>Gin distillery</span></div>
            </div>
            <div className="mo-example">
              <img src="/images/reel-hollow-ash-1100.webp" alt="Hollow Ash glamping website designed by Jorvik Web Dev" loading="lazy" />
              <div className="mo-example-cap"><strong>Hollow Ash</strong><span>Glamping</span></div>
            </div>
          </div>
          <p className="mo-lead" style={{ marginTop: "1.5rem" }}>
            See more on my{" "}
            <Link href="/portfolio" className="link-6">portfolio</Link>.
          </p>
        </div>
      </section>

      {/* 6. Reviews (word for word, reused from the homepage) -------------- */}
      <Reviews />

      {/* 7. About me ------------------------------------------------------- */}
      <section className="mo-sec">
        <div className="mo-wrap">
          <div className="mo-eyebrow">About me</div>
          <h2 className="mo-h2">You deal <span className="hl">directly with me</span></h2>
          <div className="mo-about">
            <img src="/images/hannah-portrait.jpg" alt="Illustrated portrait of Hannah at her desk" loading="lazy" />
            <p className="mo-lead">
              I&apos;m Hannah. I design and build websites for small businesses here in York. With this
              offer you deal directly with me from the first chat to launch day, so there are no account
              managers and nothing gets lost in a handover.{" "}
              <BookChatLink className="link-6">Book a free chat</BookChatLink> whenever you&apos;re ready.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Questions ------------------------------------------------------ */}
      <section className="mo-sec mo-sec-alt">
        <div className="mo-wrap">
          <div className="mo-eyebrow">Questions</div>
          <h2 className="mo-h2">Good things <span className="hl">to know</span></h2>
          <div className="mo-faq">
            <h3>What if I have no words or photos?</h3>
            <p>
              That&apos;s very common. I can&apos;t build without them, but I&apos;ll tell you exactly
              what each page needs, and if the writing fills you with dread, mention it when we chat and
              we&apos;ll talk about your options.
            </p>
            <h3>Can I update it myself?</h3>
            <p>
              Send your changes to me and I&apos;ll make them, as an hour a month is included with
              Maintain. There&apos;s no editing login to learn on this package.
            </p>
            <h3>What happens after six months?</h3>
            <p>
              We have a quick call and you choose: stay on Maintain, move up to Grow at £95 a month, or
              move down to Watch at £25 a month, which keeps your site hosted and monitored. Or leave,
              with a copy of your site files and 30 days to move to your own hosting. Nothing renews at a
              higher price without your say-so.
            </p>
            <h3>What is not included?</h3>
            <p>
              Copywriting and photography (you supply the words and images), your domain name (you buy
              and own it separately), and anything beyond {O.maxPages} pages. A simple logo is an optional
              £{O.logoAddonPrice} extra if you need one.
            </p>
            <h3>What if I need more than {O.maxPages} pages?</h3>
            <p>
              Then FastTrack isn&apos;t the right fit, and my{" "}
              <Link href="/services/brochure" className="link-6">Brochure</Link> package (eight pages,
              from £795) probably is. Mention it when we chat and I&apos;ll point you the right way.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Enquiry form --------------------------------------------------- */}
      <section className="mo-sec" id="enquiry">
        <div className="mo-wrap mo-enquiry">
          <div className="mo-eyebrow">Ask about a place</div>
          <h2 className="mo-h2">Grab one of the <span className="hl">{O.places} March places</span></h2>
          <p className="mo-lead">
            Tell me a bit about your business and I&apos;ll be in touch. Prefer to talk first?{" "}
            <BookChatLink className="link-6">Book a free chat</BookChatLink>.
          </p>
          <MarchEnquiryForm />
        </div>
      </section>
    </>
  );
}
