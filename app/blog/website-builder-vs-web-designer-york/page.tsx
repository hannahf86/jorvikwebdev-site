/* =============================================================================
   PAGE: Website builder vs web designer in York
         (route: /blog/website-builder-vs-web-designer-york)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: website builder york / website builder vs web designer.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Website Builder vs Web Designer in York: Which Is Right for You?",
  description:
    "Should you use a website builder like Wix, or hire a web designer in York? An honest comparison of cost, time and SEO, from someone who builds sites for a living.",
  path: "/blog/website-builder-vs-web-designer-york",
});

const FAQS = [
  {
    q: "Can I just use a website builder instead of hiring a web designer?",
    a: "Yes. Plenty of small businesses do, and tools like Wix and Squarespace are good. You pick a template, swap in your own words and photos, and hosting is included in the monthly price. A builder makes sense if your site is simple, money is tight and you have the time to do it yourself.",
  },
  {
    q: "What do I lose by building my own website?",
    a: "Mostly time: the software is easy, but deciding what goes where eats the weekend. You also lose a second pair of eyes, the SEO groundwork, and an easy way out. Wix sites have to stay on Wix, and Squarespace does not export your design, so moving later means rebuilding. Your words and photos stay yours, so keep your own copies.",
  },
  {
    q: "When is a website builder genuinely fine for a small business?",
    a: "A builder is a sensible choice if you are testing an idea, you only need a page or two, most of your work comes from word of mouth, you enjoy this sort of thing, or paying for a website now would leave you short for something more urgent. Buy your own domain, write your words first, keep it small, and set up a free Google Business Profile.",
  },
  {
    q: "When should I hire a web designer instead of using a builder?",
    a: "It is usually time to hire someone when people who have never heard of you need to find you on Google, your current site gets no enquiries, you want bookings or payments connected, or you have started the site three times and it still is not live. Hiring does not have to mean a big project: FastTrack is from £495 for up to five pages.",
  },
  {
    q: "Is there a middle option between doing it myself and hiring someone?",
    a: "Yes. You can build the site yourself and then have it checked over: my UX Snapshot starts from £195 and gives you a prioritised list of fixes to work through. Or start on a builder now and hire someone once the business has grown. If you own your domain and keep copies of your content, moving later is far less painful.",
  },
];

export default function BuilderVsDesignerYorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "Website builder vs web designer in York",
            path: "/blog/website-builder-vs-web-designer-york",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Website Builder vs Web Designer in York: Which Is Right for You?",
          description:
            "Should you use a website builder like Wix, or hire a web designer in York? An honest comparison of cost, time and SEO.",
          path: "/blog/website-builder-vs-web-designer-york",
          image: "/images/JWD---Computer.webp",
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Website builder</span>
            <span className="tt-hw tt-hw-g">vs web designer</span>
            <span className="tt-hw tt-hw-t">in York</span>
          </h1>
          <p className="tt-hero-sub">
            Build it yourself on Wix, or hand it to a person who&apos;ll build it for you? I design
            websites for a living, and I&apos;ll still tell you honestly which one you need.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Computer.webp"
              alt="Illustration of a website being built on a computer"
              sizes="(max-width: 2000px) 100vw, 2000px"
              srcSet="/images/JWD---Computer-p-500.webp 500w, /images/JWD---Computer-p-800.webp 800w, /images/JWD---Computer-p-1080.webp 1080w, /images/JWD---Computer-p-1600.webp 1600w, /images/JWD---Computer.webp 2000w"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Which one are you after?</div>
              <h2 className="blog-title">
                A website builder, or <span className="text-span-71">a person?</span>
              </h2>
              <div className="blog-sub-text">
                If you&apos;ve searched for a website builder in York, you could mean one of two things.
                You might want software like Wix or Squarespace, so you can build a site yourself. Or you
                might want a person who&apos;ll build it for you.
                <br />
                <br />
                I&apos;m the second kind, so you&apos;d expect me to tell you to steer clear of the first.
                I&apos;m not going to. Some businesses really don&apos;t need me yet, and I&apos;d rather
                say so now than after you&apos;ve paid me.
                <br />
                <br />
                <strong>The short answer:</strong> use a website builder if your site is simple, money is
                tight and you have the time to do it. Hire someone if customers need to find you on
                Google, the site has a proper job to do, or you&apos;ve been &quot;nearly finished&quot;
                since March.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The comparison</div>
          <h2 className="sec-title">
            Can I just use <span className="text-span-71">a website builder?</span>
          </h2>
          <p className="sec-intro">
            Yes. Plenty of small businesses do, and the tools are good. You pick a template, swap in your
            own words and photos, and hosting is included in the monthly price. Here&apos;s how the two
            compare:
          </p>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Website builder</th>
                  <th scope="col">Hiring me</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Cost to start</th>
                  <td>Wix from £9 a month, Squarespace from £12 a month</td>
                  <td>From £495 for up to 5 pages</td>
                </tr>
                <tr>
                  <th scope="row">Who does the work</th>
                  <td>You</td>
                  <td>Me, once you&apos;ve sent your words and images</td>
                </tr>
                <tr>
                  <th scope="row">How long it takes</th>
                  <td>As long as your evenings allow</td>
                  <td>About a week for a FastTrack site</td>
                </tr>
                <tr>
                  <th scope="row">SEO</th>
                  <td>The tools are there, but you do the setup</td>
                  <td>On-page and technical SEO included</td>
                </tr>
                <tr>
                  <th scope="row">When something breaks</th>
                  <td>Help articles and a support team</td>
                  <td>You email me</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sec-intro">
            The Wix and Squarespace prices are for their cheapest plans, paid yearly and before VAT,{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://zestcode.co.uk/blog/how-much-does-a-website-cost-uk/"
              className="link-6"
            >
              checked in December 2026
            </a>
            . Paying monthly costs more, and so do the plans with better selling tools. Wix has a free
            plan too, but you&apos;ll need to pay if you want to use your own domain name, and a business
            should.
          </p>
          <p className="sec-intro">
            I&apos;ve gone through the wider costs in{" "}
            <Link href="/blog/how-much-does-a-website-cost-in-york" className="link-6">
              how much does a website cost in York?
            </Link>
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">The trade-offs</div>
          <h2 className="sec-title">
            What do I lose <span className="text-span-71">doing it myself?</span>
          </h2>
          <ul className="post-list">
            <li>
              <strong>Time, mostly.</strong> The software is easy enough to use. Deciding what goes on the
              homepage, what to call your services and why your logo looks blurry on a phone is what eats
              the weekend. If it takes you 30 hours, think about what you&apos;d normally earn in 30
              hours. That&apos;s part of the price.
            </li>
            <li>
              <strong>A second pair of eyes.</strong> You know your business inside out, which makes it
              surprisingly hard to explain to somebody who doesn&apos;t. I spend a lot of my time asking
              &quot;what does that mean?&quot; about things my clients thought were obvious.
            </li>
            <li>
              <strong>The SEO groundwork.</strong> Builders give you boxes for page titles and
              descriptions. They can&apos;t tell you what people in York are typing into Google, or that
              all five of your pages are called &quot;Home&quot;.
            </li>
            <li>
              <strong>An easy way out.</strong> This one catches people by surprise. Wix sites{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere"
                className="link-6"
              >
                have to stay on Wix&apos;s servers
              </a>
              , so moving elsewhere means rebuilding. Squarespace lets you export some of your content,
              but the design doesn&apos;t come with it. Your words and photos are still yours, so keep
              your own copies.
            </li>
          </ul>
          <p className="sec-intro">
            To be fair, you can get stuck with a web designer too. Ask anyone you&apos;re thinking of
            hiring whether you&apos;ll own the site and what happens if you want to move it.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">When DIY wins</div>
          <h2 className="sec-title">
            When is a builder <span className="text-span-71">genuinely fine?</span>
          </h2>
          <p className="sec-intro">I&apos;d happily send you off to build your own if:</p>
          <ul className="post-list">
            <li>You&apos;re testing an idea and don&apos;t know yet whether it&apos;ll stick</li>
            <li>
              You only need a page or two with what you do, where you are and how to get in touch
            </li>
            <li>
              Most of your work comes from word of mouth, and people just want to check you&apos;re real
            </li>
            <li>You like this sort of thing and have the time for it</li>
            <li>Paying for a website now would leave you short for something more urgent</li>
          </ul>
          <p className="sec-intro">If that&apos;s you, these will help you get a better result:</p>
          <ol className="post-list">
            <li>
              <strong>Buy your own domain name.</strong> Keep it in an account you control, so you can
              take it with you if you move.
            </li>
            <li>
              <strong>Write your words first.</strong> Do it in a plain document before you go anywhere
              near a template.
            </li>
            <li>
              <strong>Keep it small.</strong> Three good pages are better than nine half-finished ones.
            </li>
            <li>
              <strong>Check it on your phone.</strong> Then ask a friend to find your phone number on it
              and watch where they get stuck.
            </li>
            <li>
              <strong>Set up your Google Business Profile.</strong> It&apos;s free, and it helps local
              people find you.
            </li>
          </ol>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">When to get help</div>
          <h2 className="sec-title">
            When should I <span className="text-span-71">hire someone?</span>
          </h2>
          <p className="sec-intro">It&apos;s probably time to get some help when:</p>
          <ul className="post-list">
            <li>You need people who&apos;ve never heard of you to find you on Google</li>
            <li>You have a site, but nobody gets in touch through it</li>
            <li>You want bookings, payments or other tools connected and working together</li>
            <li>You keep apologising for your website when you hand over a business card</li>
            <li>You&apos;ve started it three times and it still isn&apos;t live</li>
          </ul>
          <p className="sec-intro">
            That last one is really common, and it isn&apos;t a failing. You have a business to run. You
            probably don&apos;t do your own MOT either.
          </p>
          <p className="sec-intro">
            Hiring somebody doesn&apos;t have to mean a huge project.{" "}
            <Link href="/services/fasttrack" className="link-6">
              FastTrack
            </Link>{" "}
            is from £495 for up to 5 pages, and{" "}
            <Link href="/services/brochure" className="link-6">
              Brochure
            </Link>{" "}
            is from £795 for 8 pages that you can update yourself. You can spread the cost over 2 to 6
            months.
          </p>
          <p className="sec-intro">
            If you&apos;re comparing a few people, I&apos;ve written a guide on{" "}
            <Link href="/blog/how-to-find-a-web-designer-in-york" className="link-6">
              how to find a good web designer in York
            </Link>
            , with questions to ask and warning signs to look out for. Use it on me as well.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The in-between</div>
          <h2 className="sec-title">
            Is there a <span className="text-span-71">middle option?</span>
          </h2>
          <p className="sec-intro">
            There is, and people often don&apos;t realise they can ask for it.
          </p>
          <p className="sec-intro">
            You could build the site yourself, then have someone check it over. My{" "}
            <Link href="/services/ux-snapshot" className="link-6">
              UX Snapshot
            </Link>{" "}
            starts from £195 and gives you a report with the fixes listed in order of priority. You can
            work through them yourself.
          </p>
          <p className="sec-intro">
            Or start with a builder now and hire somebody when the business has grown. Your first website
            doesn&apos;t have to be your last one. If you own your domain and have copies of your content,
            moving later is much less painful.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Still deciding?</div>
          <h2 className="sec-title">
            Still can&apos;t <span className="text-span-71">decide?</span>
          </h2>
          <p className="sec-intro">
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free 30-minute chat
            </a>{" "}
            and tell me what you need the site to do. If a website builder would do the job, I&apos;ll say
            so, and you can get on with your day.
          </p>
          <p className="sec-intro">
            If you&apos;d rather hand the whole thing over, that&apos;s what I&apos;m here for. You can see
            more about how I work on my{" "}
            <Link href="/web-design-york" className="link-6">
              web design in York
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <TipsOutro sub="Torn between building it yourself and hiring someone? Book a free chat and I'll tell you honestly which one your business needs, with no pressure and no jargon." />
    </>
  );
}
