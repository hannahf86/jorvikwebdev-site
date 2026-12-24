/* =============================================================================
   PAGE: How to choose a website platform (Webflow, Wix, Shopify or custom)
         (route: /blog/how-to-choose-a-website-platform)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: how to choose a website platform / webflow vs wix vs shopify.
   DRAFT: prices and platform opinions to be reviewed by Hannah before launch.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "How to Choose a Website Platform: Webflow, Wix, Shopify or Custom",
  description:
    "Webflow, Wix, Shopify or a custom build? An honest, plain-English guide to choosing the right website platform for your small business.",
  path: "/blog/how-to-choose-a-website-platform",
});

const FAQS = [
  {
    q: "Which website platform is best for a small business?",
    a: "There isn't one best platform, only the one that fits what you're doing. Wix suits a simple site you want to build yourself on a budget. Webflow suits a design-led site you want to look properly made. Shopify suits selling more than a handful of products. A custom build suits anything the templates can't do, or when you want to own the lot. I build on all of them, so I pick per project rather than pushing a favourite.",
  },
  {
    q: "Is Webflow better than Wix?",
    a: "They're built for different people. Wix is the easier of the two to pick up yourself and the cheaper to start, but it's less flexible and you can't move your site off it later. Webflow gives far more control over the design and a cleaner, faster result, which is why I build a lot on it, but it has a steeper learning curve. If you want to DIY on a budget, Wix; if you want it to look designed and still edit content yourself, Webflow.",
  },
  {
    q: "Do I need Shopify for an online shop?",
    a: "If selling online is the main thing your site does, Shopify is usually worth it: it handles products, stock, payments, shipping and tax properly, which other platforms bolt on less neatly. For a mostly-brochure site with a handful of products, Shopify can be more than you need, and a simpler shop on another platform may do. It comes down to how central selling is.",
  },
  {
    q: "When should I get a custom-built website instead of using a platform?",
    a: "When you've outgrown the templates, need something none of the platforms offer, care about speed and want no monthly platform fee or lock-in. A custom build costs more up front and needs a developer (or a content system added) to change, but it's exactly what you need and it's yours. This very site is custom-built, and I build web apps and tools the same way.",
  },
  {
    q: "Can I move my website to a different platform later?",
    a: "Sometimes, but it's rarely a clean copy-and-paste. Wix sites have to stay on Wix, so moving means rebuilding. Squarespace and Webflow let you take some content but not the design. Your words and images are always yours, so keep your own copies. The easiest way to avoid a painful move is to pick the right platform for where you're heading, not just where you are today.",
  },
];

export default function ChoosePlatformPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "How to choose a website platform",
            path: "/blog/how-to-choose-a-website-platform",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "How to Choose a Website Platform: Webflow, Wix, Shopify or Custom",
          description:
            "Webflow, Wix, Shopify or a custom build? An honest, plain-English guide to choosing the right website platform for your small business.",
          path: "/blog/how-to-choose-a-website-platform",
          image: "/images/JWD---Computer.webp",
          datePublished: "2026-12-24",
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Web design</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">How to choose</span>
            <span className="tt-hw tt-hw-g">your website</span>
            <span className="tt-hw tt-hw-t">platform</span>
          </h1>
          <p className="tt-hero-sub">
            Webflow, Wix, Shopify or a custom build? I build on all of them, so here&apos;s an honest
            look at which one actually fits your business, with no favourite to sell you.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Computer.webp"
              alt="Illustration of choosing a website platform"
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
              <div className="tt-eyebrow-lg">The honest answer</div>
              <h2 className="blog-title">
                There&apos;s no best platform, <span className="text-span-71">only the right fit</span>
              </h2>
              <div className="blog-sub-text">
                &quot;What should I build my website on?&quot; is one of the questions I get most, usually
                followed by someone telling me their cousin swears by Wix. The honest answer is that none
                of them is best. They&apos;re tools, and the right one depends on what your site needs to
                do.
                <br />
                <br />
                I build on Webflow, Wix, Shopify and from scratch, so I&apos;ve no favourite to push on
                you. Here&apos;s how I&apos;d think it through.
                <br />
                <br />
                <strong>The short version:</strong> Wix for the simplest, cheapest DIY route. Webflow for
                a design-led site you want to look properly made. Shopify when you&apos;re selling more
                than a handful of products. And a custom build when you&apos;ve outgrown the templates or
                need something none of them do.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">At a glance</div>
          <h2 className="sec-title">
            The four options, <span className="text-span-71">side by side</span>
          </h2>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col">Platform</th>
                  <th scope="col">Best for</th>
                  <th scope="col">Watch out for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Wix</th>
                  <td>Simple sites you build yourself, on a budget</td>
                  <td>You can&apos;t move it off Wix later</td>
                </tr>
                <tr>
                  <th scope="row">Webflow</th>
                  <td>Design-led sites you still want to edit yourself</td>
                  <td>A steeper learning curve than Wix</td>
                </tr>
                <tr>
                  <th scope="row">Shopify</th>
                  <td>Selling more than a few products online</td>
                  <td>More than you need for a brochure site</td>
                </tr>
                <tr>
                  <th scope="row">Custom build</th>
                  <td>Anything the templates can&apos;t do, and full ownership</td>
                  <td>A higher up-front cost than a template</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sec-intro">
            Monthly platform prices move around and depend on the plan, so I&apos;ve left exact figures
            out here. For the bigger picture on what a site actually costs to build and run, I&apos;ve
            written a full guide on{" "}
            <Link href="/blog/how-much-does-a-website-cost-in-york" className="link-6">
              how much a website costs
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">The design-led one</div>
          <h2 className="sec-title">
            Webflow: <span className="text-span-71">control without the code</span>
          </h2>
          <p className="sec-intro">
            Webflow is where I build a lot of my client sites. It gives proper control over how a site
            looks and works, without you or me hand-writing everything, and the result tends to be
            cleaner and faster than a drag-and-drop builder. It has a solid content system too, so you
            can update your blog, services and team yourself once it&apos;s set up.
          </p>
          <p className="sec-intro">
            The trade-off is the learning curve. Webflow gives you a lot of power, and that takes a little
            getting used to, which is often where I come in. It&apos;s my pick when you want something
            that looks genuinely designed and still want to be able to tweak the words yourself.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The easy DIY one</div>
          <h2 className="sec-title">
            Wix: <span className="text-span-71">quickest to do yourself</span>
          </h2>
          <p className="sec-intro">
            If you want to put a simple site together yourself this weekend, Wix is hard to beat.
            It&apos;s the easiest of the lot to pick up, it&apos;s the cheapest to start, and there are
            templates for just about everything. For a sole trader who needs a tidy online presence,
            it does the job.
          </p>
          <p className="sec-intro">
            Two things to know. First, Wix sites have to stay on Wix, so if you ever want to move, you
            start again. You&apos;re renting, not owning. Second, it&apos;s less flexible than Webflow
            once you want something a bit different, and sites can get sluggish if you pile too much on.
            I&apos;ve weighed up the DIY-versus-hire question in{" "}
            <Link href="/blog/website-builder-vs-web-designer-york" className="link-6">
              website builder vs web designer
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">The shop one</div>
          <h2 className="sec-title">
            Shopify: <span className="text-span-71">built for selling</span>
          </h2>
          <p className="sec-intro">
            If selling online is the main event, start with Shopify. It handles the fiddly parts of a
            shop properly: products, stock, payments, shipping and tax, plus a huge range of add-ons for
            whatever your shop needs. Other platforms can sell too, but they bolt it on; Shopify is built
            around it.
          </p>
          <p className="sec-intro">
            It does cost more each month, and some plans charge a fee on each sale unless you use
            Shopify&apos;s own payments. For a mostly-brochure site with a handful of products, it can be
            more than you need. If a shop is central to what you do, though, it&apos;s usually worth it.
            Here&apos;s more on how I approach{" "}
            <Link href="/ecommerce" className="link-6">
              e-commerce
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The bespoke one</div>
          <h2 className="sec-title">
            Custom: <span className="text-span-71">when nothing off the shelf fits</span>
          </h2>
          <p className="sec-intro">
            Sometimes none of the platforms do what you need, and that&apos;s when a custom build earns
            its keep. You get full control, a site that&apos;s as fast as it can be, no monthly platform
            fee, and no lock-in: it&apos;s entirely yours. This very website is custom-built.
          </p>
          <p className="sec-intro">
            The trade-offs are an honest up-front cost and that bigger changes need a developer, though a
            content system can be added so you still handle the day-to-day. It&apos;s the right call when
            you&apos;ve outgrown the templates, or when you need something more like a tool than a
            website. Alongside sites I{" "}
            <Link href="/app-development" className="link-6">
              design and build web apps
            </Link>{" "}
            too, like Lindon for music teachers and Mirian, my debt tracker.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">How to decide</div>
          <h2 className="sec-title">
            Four questions to <span className="text-span-71">point you the right way</span>
          </h2>
          <p className="sec-intro">
            If you&apos;re still torn, these usually settle it:
          </p>
          <ul className="post-list">
            <li>
              <strong>Are you selling more than a few products online?</strong> If yes, lean towards
              Shopify.
            </li>
            <li>
              <strong>Do you want to build and run it yourself, cheaply, today?</strong> Wix.
            </li>
            <li>
              <strong>Do you care how it looks and want room to grow?</strong> Webflow.
            </li>
            <li>
              <strong>Do you need something none of them offer, or to own the lot?</strong> A custom
              build.
            </li>
          </ul>
          <p className="sec-intro">
            Still not sure? I made a quick{" "}
            <Link href="/find-my-web-design-service" className="link-6">
              service finder
            </Link>{" "}
            that asks a few questions and points you to a sensible starting point.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">A shortcut</div>
          <h2 className="sec-title">
            Or just <span className="text-span-71">ask me</span>
          </h2>
          <p className="sec-intro">
            Because I build on all four, I don&apos;t have a horse in this race. Tell me what you need
            your site to do and I&apos;ll tell you honestly which platform I&apos;d use and why, even if
            it&apos;s the cheapest one.{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free 30-minute chat
            </a>
            , or read more about how I approach{" "}
            <Link href="/web-design-york" className="link-6">
              web design and development in York
            </Link>
            .
          </p>
        </div>
      </section>

      <TipsOutro sub="Stuck on which platform to build on? Book a free chat and I'll give you a straight recommendation for your business, with no favourite to sell you." />
    </>
  );
}
