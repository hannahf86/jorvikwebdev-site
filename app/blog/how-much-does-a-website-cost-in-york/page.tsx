/* =============================================================================
   PAGE: How much does a website cost in York?
         (route: /blog/how-much-does-a-website-cost-in-york)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: how much does a website cost in york / affordable web design york.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "How Much Does a Website Cost in York? An Honest Pricing Guide",
  description:
    "What does a small business website cost in York? Honest prices for DIY builders, freelancers and agencies, plus my own packages from £495.",
  path: "/blog/how-much-does-a-website-cost-in-york",
});

const FAQS = [
  {
    q: "How much does a website actually cost?",
    a: "It depends on who builds it. A DIY builder like Wix or Squarespace is roughly £10 to £50 a month, a UK freelancer often £1,500 to £3,000 for a five-page site, and an agency £3,000 to £5,000. My own packages start from £495 for up to five pages and £795 for an eight-page site you can edit yourself. Online shops and web apps are quoted individually.",
  },
  {
    q: "Why do website quotes vary so wildly?",
    a: "Mostly because of who does the work, who writes the copy, how custom the design is, what the site has to do, and what has quietly been left out. SEO, mobile layouts, training and changes after launch are sometimes charged as extras, so always ask each designer for a list of what is included.",
  },
  {
    q: "Is cheap web design a false economy?",
    a: "Sometimes. A small, simple site built properly is money well spent. A cheap site becomes expensive when it is slow, hard for Google to read, or you have to pay someone every time something changes. Before you say yes, ask who owns the site and domain, whether you can update it yourself, what SEO is included, and what you will pay each month after launch.",
  },
  {
    q: "What is the cheapest honest way to get a website?",
    a: "If you have more time than money, build it yourself on Wix or Squarespace and set up a free Google Business Profile. When doing it yourself starts eating your evenings, my FastTrack package from £495 is the most affordable done-for-you option: up to five pages, SEO groundwork, optimised images and a contact form, live in about a week.",
  },
  {
    q: "What should a small business budget for a website?",
    a: "Plan for the first year, not just the build. A small site plus a year of basic care starts from about £795, and a larger editable site with more support from about £1,455. Add a domain name at roughly £10 to £30 a year, and remember the cost can usually be spread over two to six months rather than paid up front.",
  },
];

export default function WebsiteCostYorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "How much does a website cost in York?",
            path: "/blog/how-much-does-a-website-cost-in-york",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "How Much Does a Website Cost in York? An Honest Pricing Guide",
          description:
            "What does a small business website cost in York? Honest prices for DIY builders, freelancers and agencies, plus my own packages from £495.",
          path: "/blog/how-much-does-a-website-cost-in-york",
          image: "/images/news-web-design.webp",
          datePublished: "2026-12-21",
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">How much does a</span>
            <span className="tt-hw tt-hw-g">website cost</span>
            <span className="tt-hw tt-hw-t">in York?</span>
          </h1>
          <p className="tt-hero-sub">
            You need a straight number to budget, not &quot;it depends&quot;. So here are real UK
            website prices for small businesses, including my own, with nothing hidden.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/news-web-design.webp"
              alt="Illustration representing the cost of a small business website in York"
              sizes="(max-width: 2048px) 100vw, 2048px"
              srcSet="/images/news-web-design-p-500.webp 500w, /images/news-web-design-p-800.webp 800w, /images/news-web-design-p-1080.webp 1080w, /images/news-web-design-p-1600.webp 1600w, /images/news-web-design-p-2000.webp 2000w, /images/news-web-design.webp 2048w"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">The honest answer</div>
              <h2 className="blog-title">
                What a small business website <span className="text-span-71">really costs</span>
              </h2>
              <div className="blog-sub-text">
                Asking what a website costs can feel a bit like asking a builder what a house costs.
                There&apos;s a sharp intake of breath, someone says &quot;it depends&quot;, and you
                leave knowing exactly as much as you did before.
                <br />
                <br />
                It does depend. But you&apos;re trying to run a business and you need a number, so here
                are some, including mine.
                <br />
                <br />
                <strong>The short answer:</strong> if you hire me, a small business website starts from
                £495 for up to 5 pages, or £795 for 8 pages you can update yourself. Across the UK, a
                freelancer will often charge £1,500 to £3,000 for a five-page site, and an agency £3,000
                to £5,000.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The numbers</div>
          <h2 className="sec-title">
            How much does a website <span className="text-span-71">actually cost?</span>
          </h2>
          <p className="sec-intro">Here&apos;s roughly what you&apos;ll find when you start looking around.</p>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col">Option</th>
                  <th scope="col">Typical cost</th>
                  <th scope="col">Good for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">DIY builder (Wix, Squarespace)</th>
                  <td>£10 to £50 a month</td>
                  <td>Testing an idea, or very tight budgets</td>
                </tr>
                <tr>
                  <th scope="row">Freelancer, 5 pages</th>
                  <td>£1,500 to £3,000</td>
                  <td>Most small businesses</td>
                </tr>
                <tr>
                  <th scope="row">Agency, 5 pages</th>
                  <td>£3,000 to £5,000</td>
                  <td>Businesses that need a whole team</td>
                </tr>
                <tr>
                  <th scope="row">Jorvik Web Dev FastTrack, up to 5 pages</th>
                  <td>From £495</td>
                  <td>Getting online quickly with your own words and photos</td>
                </tr>
                <tr>
                  <th scope="row">Jorvik Web Dev Brochure, 8 pages</th>
                  <td>From £795</td>
                  <td>Growing businesses that want to edit their own site</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sec-intro">
            The first three rows are UK figures from{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://whito.co.uk/research/website-design-costs-uk/"
              className="link-6"
            >
              Whito&apos;s 2026 pricing research
            </a>
            . Other guides put them higher or lower.{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.bark.com/en/gb/web-design/web-design-price-guide"
              className="link-6"
            >
              Bark
            </a>
            , for example, has small basic sites at £300 to £1,000. I couldn&apos;t find decent figures
            for York on its own, so treat these as a guide.
          </p>
          <p className="sec-intro">
            Online shops, booking systems and web apps cost more because there&apos;s more to build and
            test. I quote for those individually, before any work starts.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Comparing quotes</div>
          <h2 className="sec-title">
            Why do quotes <span className="text-span-71">vary so wildly?</span>
          </h2>
          <p className="sec-intro">
            You can send the same email to three web designers and get three prices that don&apos;t look
            like they&apos;re for the same job. Often, they aren&apos;t. These are the things that
            usually move the number:
          </p>
          <ul className="post-list">
            <li>
              <strong>Who&apos;s doing the work.</strong> An agency price has to cover project managers,
              account managers and an office. With me, you&apos;re paying for one person, and she&apos;s
              the one answering your emails.
            </li>
            <li>
              <strong>Who writes the words.</strong> Copywriting takes time. My FastTrack price is low
              partly because you supply the text and images.
            </li>
            <li>
              <strong>How custom the design is.</strong> Starting from a tested layout is quicker than
              drawing every page from scratch.
            </li>
            <li>
              <strong>What the site has to do.</strong> Five pages and a contact form is a small job. Add
              bookings, payments or a members&apos; area and it&apos;s a much bigger one.
            </li>
            <li>
              <strong>What&apos;s been left out.</strong> This is the one to watch. SEO, mobile layouts,
              training and changes after launch are sometimes extras, and you might not find out until
              the second invoice.
            </li>
          </ul>
          <p className="sec-intro">
            If two quotes are miles apart, ask both people for a list of what&apos;s included. The gap
            normally explains itself.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Cheap vs good value</div>
          <h2 className="sec-title">
            Is cheap web design <span className="text-span-71">a false economy?</span>
          </h2>
          <p className="sec-intro">
            Sometimes. I&apos;d be daft to say cheap is always bad when my own prices start at £495.
          </p>
          <p className="sec-intro">
            A small, simple site done properly is money well spent. A cheap site becomes expensive when
            it&apos;s slow, Google can&apos;t make sense of it, or you have to pay somebody every time
            your opening hours change. Then you end up buying the same website twice.
          </p>
          <p className="sec-intro">Before you say yes to any quote, cheap or otherwise, ask:</p>
          <ol className="post-list">
            <li>Who owns the website and the domain name once I&apos;ve paid?</li>
            <li>Can I update it myself, and will you show me how?</li>
            <li>Is basic SEO included? What does that cover?</li>
            <li>What will I pay every month or year after launch?</li>
            <li>What happens if I want to leave?</li>
          </ol>
          <p className="sec-intro">
            A good designer will answer all five without getting shifty. If the domain is going to be
            registered in their name, ask them to put it in yours.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">On a budget</div>
          <h2 className="sec-title">
            What&apos;s the cheapest <span className="text-span-71">honest option?</span>
          </h2>
          <p className="sec-intro">
            If you have more time than money, build it yourself. Wix and Squarespace are perfectly
            decent, and a simple site you&apos;ve made is far better than an expensive one you keep
            putting off. Set up a Google Business Profile too. It&apos;s free, and for a local business
            it&apos;s one of the most useful things you can do this week.
          </p>
          <p className="sec-intro">
            The real cost of DIY is your time. If you&apos;ve spent four Sunday evenings trying to line
            up a button, it may be time to hand it over. I&apos;ve weighed up both routes in{" "}
            <Link href="/blog/website-builder-vs-web-designer-york" className="link-6">
              website builder vs web designer in York
            </Link>
            .
          </p>
          <p className="sec-intro">
            When you get to that point,{" "}
            <Link href="/services/fasttrack" className="link-6">
              FastTrack
            </Link>{" "}
            is my most affordable website. From £495, you get:
          </p>
          <ul className="post-list">
            <li>Up to 5 pages</li>
            <li>On-page and technical SEO</li>
            <li>Images resized and optimised so the site loads quickly</li>
            <li>A contact form that goes straight to your inbox</li>
          </ul>
          <p className="sec-intro">
            It takes about a week once I have your words and images. That last bit matters. Content is
            what holds up most websites, so having it ready is the best way to keep the job quick and the
            price down.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Budgeting</div>
          <h2 className="sec-title">
            What should a small <span className="text-span-71">business budget?</span>
          </h2>
          <p className="sec-intro">
            Plan for the first year, because the build is only part of it. Here are two examples using my
            prices:
          </p>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Starting small</th>
                  <th scope="col">Room to grow</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Website</th>
                  <td>FastTrack, from £495</td>
                  <td>Brochure, from £795</td>
                </tr>
                <tr>
                  <th scope="row">Care plan for 12 months</th>
                  <td>Watch at £25 a month: £300</td>
                  <td>Maintain at £55 a month: £660</td>
                </tr>
                <tr>
                  <th scope="row">First-year total</th>
                  <td>
                    <strong>From £795</strong>
                  </td>
                  <td>
                    <strong>From £1,455</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sec-intro">
            Watch covers monitoring, security and updates. Maintain adds an hour of changes each month,
            which is handy if you&apos;d rather email me than log in.
          </p>
          <p className="sec-intro">
            Every website also needs a domain name and hosting, so check whether they&apos;re in any
            quote you&apos;re given. A .co.uk domain is usually somewhere around £10 to £30 a year.
          </p>
          <p className="sec-intro">
            If paying in one go would be a stretch, tell me. Bigger projects can be spread over 2 to 6
            months, and FastTrack is split simply: half to book and half at launch.
          </p>
          <p className="sec-intro">
            As for which to choose, go for the smallest site that does the job. If you&apos;re a sole
            trader who needs people to find you, trust you and get in touch, five good pages will do
            that. If you plan to blog, add team members or change your services often,{" "}
            <Link href="/services/brochure" className="link-6">
              Brochure
            </Link>{" "}
            will save you hassle later.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Still not sure?</div>
          <h2 className="sec-title">
            Not sure which <span className="text-span-71">one you need?</span>
          </h2>
          <p className="sec-intro">
            I&apos;m Hannah, and I design and build{" "}
            <Link href="/web-design-york" className="link-6">
              websites for small businesses in York
            </Link>
            . If you&apos;d like a straight answer about what yours would cost,{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              book a free 30-minute chat
            </a>
            . Bring your questions, your budget and any quotes that have left you baffled.
          </p>
          <p className="sec-intro">
            If DIY is the better choice for you right now, I&apos;ll tell you. Tea optional but
            encouraged.
          </p>
        </div>
      </section>

      <TipsOutro sub="Weighing up a website and want a straight answer on cost? Book a free chat and I'll tell you honestly what yours would need, with no pressure and no jargon." />
    </>
  );
}
