/* =============================================================================
   PAGE: How to find a good web designer in York
         (route: /blog/how-to-find-a-web-designer-in-york)
   Tips & Tricks guide. Shared article styling + <TipsOutro />.
   Main intent: finding / choosing / comparing a reliable local web designer.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "How to Find a Good Web Designer in York (Plain-English Guide) | Jorvik Web Dev",
  description:
    "A plain-English guide to finding and choosing a reliable web designer in York: what to look for, the questions to ask, the red flags to avoid, and what to budget.",
  path: "/blog/how-to-find-a-web-designer-in-york",
});

export default function FindWebDesignerYorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "How to find a good web designer in York",
            path: "/blog/how-to-find-a-web-designer-in-york",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "How to Find a Good Web Designer in York (Plain-English Guide)",
          description:
            "A plain-English guide to finding and choosing a reliable web designer in York: what to look for, the questions to ask, the red flags to avoid, and what to budget.",
          path: "/blog/how-to-find-a-web-designer-in-york",
          image: "/images/JWD---Tips.svg",
          datePublished: "2026-12-16",
        })}
      />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">How to find</span>
            <span className="tt-hw tt-hw-g">a good web designer</span>
            <span className="tt-hw tt-hw-t">in York</span>
          </h1>
          <p className="tt-hero-sub">
            Hiring someone to build your website is a leap of faith, especially if the last person
            who mentioned &quot;responsive frameworks&quot; made your eyes glaze over. Here&apos;s a
            plain-English guide to finding a web designer you can actually trust, in York or anywhere
            else.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Tips.svg"
              alt="Illustration representing choosing a web designer"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Written by a York web designer</div>
              <h2 className="blog-title">
                Yes, I build websites too, so I&apos;ll{" "}
                <span className="text-span-71">be straight with you</span>
              </h2>
              <div className="blog-sub-text">
                I&apos;m Hannah, an independent UX engineer in York, so I have an obvious interest
                here. I&apos;m not going to pretend otherwise. But a bad experience with a web designer
                puts people off for years, and that helps nobody, including me. So this is the honest
                version: how to choose well, what to ask, and what to walk away from, whether you end
                up working with me or not.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">01</div>
          <h2 className="sec-title">
            Start with what you <span className="text-span-71">actually need</span>
          </h2>
          <p className="sec-intro">
            Before you talk to anyone, get clear on the job. &quot;I need a website&quot; can mean very
            different things, and the right designer for one isn&apos;t always right for another. Are
            you after a brand-new site, a refresh of one that looks dated, more enquiries from the
            visitors you already get, or something bigger like an online shop or a booking system?
          </p>
          <p className="sec-intro">
            You don&apos;t need a technical spec. A few plain sentences about your business, who your
            customers are, and what you want the site to do for you is plenty. A good designer will
            help you shape the rest. If someone needs you to arrive with all the answers, that&apos;s a
            sign they want an order-taker, not a partner.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">02</div>
          <h2 className="sec-title">
            Where to look in <span className="text-span-71">York</span>
          </h2>
          <p className="sec-intro">
            A personal recommendation from another business owner you trust is worth more than any
            directory, so ask around first. After that, a Google or Maps search for a web designer in
            York turns up local studios, freelancers and bigger agencies. Local business groups, the
            York Growth Hub and networking events are good places to find people who actually know the
            area.
          </p>
          <p className="sec-intro">
            Whoever you find, the next step is the same: look past the search ranking and the slick
            homepage, and judge them on the proof points below. Being top of the results tells you they
            are good at their own SEO, which is a decent sign, but it is not the whole story.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">03</div>
          <h2 className="sec-title">
            The proof points that <span className="text-span-71">actually matter</span>
          </h2>
          <p className="sec-intro">
            The trick to comparing web designers is to score each of them against the same short list,
            so you&apos;re comparing like with like instead of being swayed by whoever has the nicest
            homepage.
          </p>
          <h3 className="tip-h3">Real, recent work you can look at</h3>
          <p className="sec-intro">
            Ask to see live sites they&apos;ve built, ideally for businesses a bit like yours. Click
            around them on your phone. Do they load quickly, read clearly, and feel easy to use? A
            portfolio of pretty pictures isn&apos;t the same as working websites you can actually visit.
          </p>
          <h3 className="tip-h3">Genuine reviews</h3>
          <p className="sec-intro">
            Look for reviews on Google rather than only hand-picked quotes on their own site. You&apos;re
            looking for a pattern of people saying the person was easy to work with and did what they
            promised.
          </p>
          <h3 className="tip-h3">Clear pricing</h3>
          <p className="sec-intro">
            Designers who put real prices, or at least honest starting prices, on their site tend to be
            the ones with nothing to hide. Vague &quot;contact us for a quote&quot; on everything often
            means the price depends on how much they think you&apos;ll pay.
          </p>
          <h3 className="tip-h3">Plain English</h3>
          <p className="sec-intro">
            If they can&apos;t explain what they do without jargon now, they won&apos;t suddenly start
            once they have your money. You want someone who makes you feel clever, not someone who makes
            you feel daft for asking.
          </p>
          <h3 className="tip-h3">Who actually does the work</h3>
          <p className="sec-intro">
            With a freelancer or a small studio you usually deal with the person building your site.
            With a bigger agency you might be passed between a salesperson, an account manager and a
            developer you never meet. Neither is wrong, but know which you&apos;re getting.
          </p>
          <h3 className="tip-h3">SEO, training and support</h3>
          <p className="sec-intro">
            Check whether the basics of SEO are built in or charged as an extra, whether they&apos;ll
            teach you to update the site yourself, and whether anyone is there after launch. A site
            nobody can update slowly dies.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">04</div>
          <h2 className="sec-title">
            Questions to ask <span className="text-span-71">before you say yes</span>
          </h2>
          <p className="sec-intro">
            Take these to a first chat. The answers tell you as much as the website itself.
          </p>
          <ul className="post-list">
            <li>Can I see two or three live sites you&apos;ve built for businesses like mine?</li>
            <li>What&apos;s included in the price, and what counts as an extra?</li>
            <li>Will I own the website and be able to move it if I ever need to?</li>
            <li>Will you show me how to update it myself?</li>
            <li>Is SEO included, and what does that actually cover?</li>
            <li>Who will I be dealing with day to day?</li>
            <li>What happens after launch if something breaks or I need a change?</li>
            <li>How do you handle timelines, and what do you need from me to stay on track?</li>
          </ul>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">05</div>
          <h2 className="sec-title">
            Red flags to <span className="text-span-71">walk away from</span>
          </h2>
          <ul className="post-list">
            <li>No live examples, only mock-ups or stock images.</li>
            <li>Prices that are a total mystery until you&apos;re on a sales call.</li>
            <li>They own the site and hold it hostage, so you can never leave.</li>
            <li>Everything explained in jargon, and a slight impatience when you ask.</li>
            <li>No training, so you&apos;re dependent on them for every tiny change.</li>
            <li>They go quiet the moment the site is live.</li>
            <li>Pressure to decide today, or a &quot;price only good this week&quot;.</li>
          </ul>
          <p className="sec-intro">
            None of these mean someone is dishonest, but together they tell you how it will feel to work
            with them. Trust that.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">06</div>
          <h2 className="sec-title">
            Does &quot;near me&quot; <span className="text-span-71">actually matter?</span>
          </h2>
          <p className="sec-intro">
            Honestly, less than you&apos;d think. Plenty of great web design happens over video calls and
            email, and a brilliant designer two hours away beats an average one down the road. So
            don&apos;t rule someone out just because they&apos;re not local.
          </p>
          <p className="sec-intro">
            That said, local has real perks. You can meet for a coffee, they understand your area and
            your customers, and it&apos;s easy to support another local business. If that matters to you,
            look for someone York-based who&apos;s equally happy working remotely, so you get the best of
            both.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">07</div>
          <h2 className="sec-title">
            What should it <span className="text-span-71">cost?</span>
          </h2>
          <p className="sec-intro">
            For a small business website in the UK, you&apos;ll commonly see figures anywhere from a few
            hundred pounds for a simple site to £5,000 or more for a larger custom build. A tidy,
            well-built small business site often lands somewhere in the hundreds to low thousands, and
            e-commerce, web apps or bespoke software cost more because there&apos;s more to build.
          </p>
          <p className="sec-intro">
            What moves the price is the number of pages, whether you&apos;re selling online, any custom
            features, and how much of the writing and photography you provide. Cheapest is rarely best
            value, but nor is most expensive. Look for clear pricing, a sensible scope, and the option to
            spread the cost rather than hand over a big lump sum up front. You can see how I price things
            on my{" "}
            <Link href="/#services" className="link-6">
              services and pricing
            </Link>{" "}
            section, from a{" "}
            <Link href="/services/fasttrack" className="link-6">
              FastTrack website
            </Link>{" "}
            for a quick launch to a larger{" "}
            <Link href="/services/brochure" className="link-6">
              Brochure website
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">If you&apos;d like a hand</div>
          <h2 className="sec-title">
            How I <span className="text-span-71">work</span>
          </h2>
          <p className="sec-intro">
            For what it&apos;s worth, here&apos;s how I measure up against that list. I&apos;m a
            York-based UX engineer, so one person designs and builds your site from first chat to launch.
            My prices are on the site, SEO and training are included as standard, you own everything, and
            there are optional care plans if you want ongoing help. You can look at{" "}
            <Link href="/portfolio" className="link-6">
              my recent work
            </Link>{" "}
            and decide for yourself.
          </p>
          <p className="sec-intro">
            And if you&apos;d just like a friendly, no-jargon second opinion before you choose anyone,{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              book a free chat →
            </a>{" "}
            and bring your questions. No hard sell, I promise.
          </p>
        </div>
      </section>

      <TipsOutro sub="Choosing a web designer shouldn't feel like a gamble. If you'd like one who explains everything in plain English and builds you a site you can actually run, that's what I'm here for." />
    </>
  );
}
