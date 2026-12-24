/* =============================================================================
   PAGE: Webflow, Wix or Shopify? How to pick the right platform
         (route: /blog/webflow-vs-wix-vs-shopify-york)
   Tips & Tricks article (written by Hannah). Shared article styling + <TipsOutro />.
   Main keyword: webflow vs wix vs shopify / which website platform york.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Webflow, Wix or Shopify? How to Pick the Right Platform for Your York Business",
  description:
    "Webflow, Wix or Shopify? A York web developer explains what each platform does best, where each one bites back, and how to choose before you build.",
  path: "/blog/webflow-vs-wix-vs-shopify-york",
});

/* FAQ schema derived from the article body, for rich-result eligibility. */
const FAQS = [
  {
    q: "Which website platform is best for a small business?",
    a: "It depends on what the site is for. Webflow suits brochure sites with a blog and bespoke design, Wix suits a simple site plus a small shop launched quickly, and Shopify suits online stores that plan to grow. I build on all three, so I pick per project rather than pushing a favourite.",
  },
  {
    q: "Is Webflow good for SEO?",
    a: "Yes. Webflow gives you clean, semantic HTML, editable meta data, custom schema and tidy URL structures, which is exactly what search engines like. It also has a genuinely capable CMS for structured content, so a brochure site with a blog can be both well designed and well optimised.",
  },
  {
    q: "Is Wix bad for SEO?",
    a: "Not inherently, but it is easy to misuse. Wix gives you the tools, yet nothing stops you styling a paragraph as a heading, skipping alt text, or ending up with several H1s on a page. The platform will not warn you; it will just rank you lower. If you use Wix, follow semantic HTML from day one and have the structure checked before you publish.",
  },
  {
    q: "Do I need Shopify for an online shop?",
    a: "If selling is the main purpose of your site, Shopify is usually the grown-up answer: inventory, shipping, tax and payments are built in and the checkout is hard to break. For a five-page brochure site with a blog it is more than you need. It comes down to how central selling is.",
  },
  {
    q: "What if none of the platforms fit my business?",
    a: "Then a custom build may be the honest answer. If you need user accounts, dashboards, complex bookings or data that behaves like an application rather than a page, a website builder starts to creak. A custom web app does exactly what your process demands, scales the way you decide, and is entirely yours.",
  },
];

export default function WebflowVsWixVsShopifyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "Webflow, Wix or Shopify?",
            path: "/blog/webflow-vs-wix-vs-shopify-york",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Webflow, Wix or Shopify? How to Pick the Right Platform for Your York Business",
          description:
            "Webflow, Wix or Shopify? What each platform does best, where each one bites back, and how to choose before you build.",
          path: "/blog/webflow-vs-wix-vs-shopify-york",
          image: "/images/JWD---Computer.webp",
          datePublished: "2026-12-24",
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Web design</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Webflow, Wix</span>
            <span className="tt-hw tt-hw-g">or Shopify?</span>
            <span className="tt-hw tt-hw-t">Pick the right one</span>
          </h1>
          <p className="tt-hero-sub">
            A straight answer to &quot;which website builder is best?&quot; There isn&apos;t one. Here&apos;s
            what Webflow, Wix and Shopify each do best, where each bites back, and how to choose before
            you build.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Computer.webp"
              alt="Illustration comparing website platforms"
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
              <div className="tt-eyebrow-lg">Which website builder is best?</div>
              <h2 className="blog-title">
                The honest answer: <span className="text-span-71">it depends</span>
              </h2>
              <div className="blog-sub-text">
                Every few weeks, a York business owner sits across from me with a coffee and asks the same
                question: &quot;Which website builder is best?&quot;
                <br />
                <br />
                The honest answer is the one nobody wants on a Tuesday morning: it depends. It depends on
                what you sell, how often you update the site, how much it needs to grow, and how much of
                the maintenance you want to hold in your own hands.
                <br />
                <br />
                As a Webflow certified web developer and designer, you may think my answer to every
                project is, that&apos;s right, Webflow, but it is not! There are specific use cases for
                each builder. I have talked clients out of Webflow, steered them towards Shopify, and once
                gently rescued a Wix site that had seven H1 tags and a contact form that emailed nobody.
                Choosing the wrong platform is rarely fatal, but it is expensive, and it tends to show up
                as a problem eighteen months later, right when you were hoping the website would just get
                on with its job.
                <br />
                <br />
                So here is how I think about it, platform by platform, with a bit of web development in
                York and SEO in York thrown in, because both matter more than most people expect.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">First things first</div>
          <h2 className="sec-title">
            Start with the question, <span className="text-span-71">not the platform</span>
          </h2>
          <p className="sec-intro">Before comparing logos, answer three things.</p>
          <ul className="post-list">
            <li>
              <strong>What is the site mainly for?</strong> Telling people who you are, publishing
              content, taking bookings, or selling products? A site that explains is a different animal
              from a site that sells.
            </li>
            <li>
              <strong>How much will it change?</strong> A tradesperson&apos;s five-page site might be
              touched twice a year. A shop with a weekly drop of new stock is touched constantly.
            </li>
            <li>
              <strong>Who is looking after it?</strong> If it&apos;s you, the editing experience matters.
              If it&apos;s your developer, the flexibility matters. If it&apos;s both, you need a platform
              that keeps you out of each other&apos;s way.
            </li>
          </ul>
          <p className="sec-intro">
            With those answers in your pocket, the platforms start to sort themselves.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Option one</div>
          <h2 className="sec-title">
            Webflow: <span className="text-span-71">the brochure site that does its homework</span>
          </h2>
          <p className="sec-intro">
            Webflow is at its best when the site is primarily a showcase, often with a blog, and the
            design needs to look like someone actually thought about it.
          </p>
          <h3 className="tip-h3">Where it shines</h3>
          <ul className="post-list">
            <li>
              <strong>Brochure sites with a blog.</strong> Clean, fast pages, with a CMS that lets you
              publish articles without wondering what you&apos;ve just broken.
            </li>
            <li>
              <strong>Animation done properly.</strong> Webflow&apos;s interactions run on GSAP, the same
              animation library used on award-winning sites. Scroll effects, reveals and page transitions
              can feel considered rather than bolted on, and they can be built without piling on
              third-party plugins that slow everything down.
            </li>
            <li>
              <strong>A genuinely capable CMS.</strong> If you need structured content, such as case
              studies linked to services, team members linked to locations, or resources filtered by
              category, Webflow&apos;s collections handle elaborate database-style requirements without a
              custom back end.
            </li>
            <li>
              <strong>Clean code and full control.</strong> Semantic HTML, editable meta data, custom
              schema, and tidy URL structures give search engines exactly what they like.
            </li>
          </ul>
          <h3 className="tip-h3">Where it bites</h3>
          <p className="sec-intro">
            Webflow&apos;s ecommerce is fine for a small catalogue, but it was not built to be the engine
            of a store with thousands of products and a serious fulfilment operation. It also has a
            steeper learning curve for clients who want to restructure pages themselves. That is not a
            flaw so much as a trade: the control that makes it great for developers can feel like a lot if
            you only wanted to change a phone number.
          </p>
          <p className="sec-intro">
            <strong>Best for:</strong> Professional services, creative businesses, hospitality, charities,
            and anyone whose site is a brochure with a blog and a personality. If you are looking at{" "}
            <Link href="/web-design-york" className="link-6">
              Webflow web design in York
            </Link>
            , this is the territory, and a{" "}
            <Link href="/services/brochure" className="link-6">
              Brochure site
            </Link>{" "}
            is usually the right package for it.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Option two</div>
          <h2 className="sec-title">
            Wix: <span className="text-span-71">the middle ground with a trapdoor</span>
          </h2>
          <p className="sec-intro">
            Wix deserves more credit than it gets from developers, and more caution than it gets from its
            own adverts.
          </p>
          <h3 className="tip-h3">Where it shines</h3>
          <ul className="post-list">
            <li>
              <strong>Brochure and small shop in one.</strong> If you need a tidy site plus a modest
              online shop for a handful of products, Wix can cover both without needing a second platform.
            </li>
            <li>
              <strong>Speed to launch.</strong> You can go from idea to live site quickly, which suits a
              new business that needs something respectable by Friday.
            </li>
            <li>
              <strong>Friendly editing.</strong> Drag, drop, done. Business owners generally feel
              comfortable in it.
            </li>
          </ul>
          <h3 className="tip-h3">Where it bites</h3>
          <p className="sec-intro">
            Here is the catch. Wix templates look wonderful in the demo, then you swap in your own photos
            and your own wording, and the design starts to wobble. Text that was three words is now
            twelve. Images that were landscape are now portrait. Someone nudges a box and the mobile
            layout quietly falls apart.
          </p>
          <p className="sec-intro">
            Then there is the SEO side. Wix gives you the tools, but nothing stops you from misusing them.
            You can style a paragraph as a heading because it looks right, skip alt text on every image,
            end up with several H1s on one page, or stack headings in an order that makes no sense to a
            screen reader or a search engine. The platform will not complain. It will simply rank you
            lower and say nothing.
          </p>
          <p className="sec-intro">
            I have lost count of the Wix sites I have audited where the design looked polished and the
            underlying structure was a pile of divs wearing a trench coat.
          </p>
          <p className="sec-intro">
            <strong>Best for:</strong> Small businesses that need a decent site and a small shop quickly,
            and are happy to keep things simple. If you choose Wix, follow semantic HTML principles from
            day one, and have someone{" "}
            <Link href="/services/ux-snapshot" className="link-6">
              check the structure
            </Link>{" "}
            before you publish. If you&apos;d rather hand it over, my{" "}
            <Link href="/services/fasttrack" className="link-6">
              FastTrack
            </Link>{" "}
            package gets a tidy five-page site live in about a week.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Option three</div>
          <h2 className="sec-title">
            Shopify: <span className="text-span-71">built for stores that plan to grow</span>
          </h2>
          <p className="sec-intro">
            If the main purpose of your website is to sell products, Shopify is usually the grown-up
            answer.
          </p>
          <h3 className="tip-h3">Where it shines</h3>
          <ul className="post-list">
            <li>
              <strong>Built to scale.</strong> Inventory, variants, discounts, shipping rules, tax,
              abandoned carts, and payment processing are all baked in. Whether you sell twenty products
              or twenty thousand, the foundations hold up.
            </li>
            <li>
              <strong>Templates that protect you from yourself.</strong> Shopify themes are restrictive on
              purpose. You cannot casually drag a checkout button into the wrong place, and that is a
              feature. A store that is hard to break is a store that keeps taking money while you are busy
              elsewhere.
            </li>
            <li>
              <strong>A strong app ecosystem.</strong> Reviews, subscriptions, loyalty schemes, and
              shipping integrations are a click away.
            </li>
            <li>
              <strong>Developer flexibility when you need it.</strong> Those restrictions are not a
              ceiling. A developer can customise a theme, build bespoke sections, adjust product page
              layouts, and add functionality that a standard template does not offer, while still keeping
              the safe, tested checkout underneath.
            </li>
          </ul>
          <h3 className="tip-h3">Where it bites</h3>
          <p className="sec-intro">
            Shopify is not the platform for a five-page brochure site with a blog. You can bend it that
            way, but it is like using a van to pop to the corner shop. Content publishing is also more
            basic than Webflow&apos;s, and apps can add up in monthly cost if you collect them like
            loyalty stamps.
          </p>
          <p className="sec-intro">
            <strong>Best for:</strong> Online shops, especially independent retailers and makers planning
            to grow. If you are comparing{" "}
            <Link href="/ecommerce" className="link-6">
              Shopify development in York
            </Link>{" "}
            options, the key question is how much customisation your store really needs.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The fine print</div>
          <h2 className="sec-title">
            The things nobody mentions <span className="text-span-71">in the sales pitch</span>
          </h2>
          <p className="sec-intro">
            A few points sit underneath all three platforms, and they matter more than the feature list.
          </p>
          <ul className="post-list">
            <li>
              <strong>Ownership and exit.</strong> Ask how easy it is to move your content out if you
              change your mind. Some platforms make that straightforward; others make you rebuild from
              scratch. It is worth knowing before you commit.
            </li>
            <li>
              <strong>Page speed.</strong> Speed affects both your visitors&apos; patience and your search
              performance. Heavy templates, oversized images, and too many plugins slow any platform down.
              A well-built site on any of the three can be quick, and a badly built one on any of the
              three can crawl.
            </li>
            <li>
              <strong>Local SEO.</strong> For SEO in York, the platform is only part of the picture. You
              also need a properly set up Google Business Profile, consistent business details across the
              web, clear location signals on your pages, and{" "}
              <Link href="/services/keyword-research" className="link-6">
                content written for the people who actually search
              </Link>{" "}
              for what you do in this city. A beautiful site that never mentions where you work is
              a bit like a shop with no sign. My{" "}
              <Link href="/services/seo-repair" className="link-6">
                SEO services in York
              </Link>{" "}
              start with exactly this groundwork.
            </li>
            <li>
              <strong>Accessibility.</strong> Good structure, readable contrast, descriptive links, and
              keyboard-friendly navigation help real people and help search engines. This is easier to get
              right when the platform lets you control the markup, and harder when a template makes
              decisions for you.
            </li>
            <li>
              <strong>Maintenance.</strong> Sites do not look after themselves. Updates, backups, security
              checks, and content tweaks all need an owner. My{" "}
              <Link href="/services/maintain" className="link-6">
                website maintenance packages
              </Link>{" "}
              exist because &quot;I&apos;ll sort it later&quot; has a way of becoming &quot;why is the
              contact form broken?&quot;
            </li>
          </ul>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Side by side</div>
          <h2 className="sec-title">
            Quick <span className="text-span-71">comparison</span>
          </h2>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Webflow</th>
                  <th scope="col">Wix</th>
                  <th scope="col">Shopify</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Best for</th>
                  <td>Brochure sites with a blog, bespoke design</td>
                  <td>Brochure plus small shop, quick launch</td>
                  <td>Online stores that need to scale</td>
                </tr>
                <tr>
                  <th scope="row">Animation</th>
                  <td>Strong, built on GSAP</td>
                  <td>Basic</td>
                  <td>Theme-dependent</td>
                </tr>
                <tr>
                  <th scope="row">CMS and databases</th>
                  <td>Powerful and flexible</td>
                  <td>Limited</td>
                  <td>Product-focused</td>
                </tr>
                <tr>
                  <th scope="row">Risk of breaking the design</th>
                  <td>Low in skilled hands</td>
                  <td>High with templates</td>
                  <td>Very low</td>
                </tr>
                <tr>
                  <th scope="row">SEO control</th>
                  <td>Excellent</td>
                  <td>Good tools, easy to misuse</td>
                  <td>Good, theme-dependent</td>
                </tr>
                <tr>
                  <th scope="row">Developer customisation</th>
                  <td>Extensive</td>
                  <td>Limited</td>
                  <td>Strong via theme code</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The fourth option</div>
          <h2 className="sec-title">
            When none of them <span className="text-span-71">is the right answer</span>
          </h2>
          <p className="sec-intro">
            Sometimes the honest recommendation is none of the above. If you are building something with
            user accounts, dashboards, bookings with complex rules, bespoke workflows, or data that needs
            to behave like an application rather than a page, a website builder will start to creak. That
            is where a custom build earns its place.
          </p>
          <p className="sec-intro">
            Custom web apps let you design the exact logic your business needs, from client portals and
            booking systems to internal tools and subscription products, without bending a template into a
            shape it was never meant to hold. They cost more upfront and need proper planning, but they
            are yours, they scale the way you decide, and they do precisely what your process demands. If
            your idea sounds more like software than a website, have a look at my{" "}
            <Link href="/app-development" className="link-6">
              custom web app development
            </Link>{" "}
            work, or take the quiz below and see where you land.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Still deciding?</div>
          <h2 className="sec-title">
            Not sure which <span className="text-span-71">one is yours?</span>
          </h2>
          <p className="sec-intro">
            If your head is spinning a little, that is normal. Take my short{" "}
            <Link href="/find-my-web-design-service" className="link-6">
              platform quiz
            </Link>{" "}
            and I&apos;ll point you towards the platform that fits your business, your budget, and the way
            you like to work.
          </p>
          <p className="sec-intro">
            If you would rather talk it through,{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              get in touch
            </a>{" "}
            and I&apos;ll have a friendly chat about what your site actually needs. Warmly, no jargon, and
            no pressure to pick the platform I happen to be certified in.
          </p>
        </div>
      </section>

      <TipsOutro sub="Still weighing up Webflow, Wix and Shopify? Take the quiz or book a free chat, and I'll give you a straight recommendation for your business, with no favourite to sell you." />
    </>
  );
}
