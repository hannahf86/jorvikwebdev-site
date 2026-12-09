/* ===== PAGE: E-commerce / Shopify & Wix (route: /ecommerce) ===== */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ServiceIcon } from "@/components/sections/services/ServiceIcon";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

export const metadata = pageMetadata({
  title: "Shopify & E-commerce Website Development in York | Jorvik Web Dev",
  description:
    "Shopify and Wix e-commerce websites, designed and built by an independent York UX engineer. Easy-to-run online shops for small businesses across the UK.",
  path: "/ecommerce",
});

const FEATURES = [
  { title: "Shopify stores", desc: "Full Shopify builds, set up so you can run them yourself: products, collections, checkout and payments.", icon: "cart" as const },
  { title: "Wix stores", desc: "Wix and Wix Studio shops for smaller catalogues, where an easy editor matters more than deep customisation.", icon: "pages" as const },
  { title: "Custom e-commerce", desc: "When an off-the-shelf platform won't fit, a bespoke shop built around exactly how you sell.", icon: "code" as const },
  { title: "Set up to convert", desc: "Clear product pages, a checkout that doesn't lose people, and UX decisions based on how shoppers actually behave.", icon: "route" as const },
  { title: "Connected to your tools", desc: "Email marketing, inventory, shipping and the apps you already use, wired in so you're not copying data by hand.", icon: "plug" as const },
  { title: "Findable", desc: "The SEO groundwork so your products can be found on Google, and your shop is fast on a phone.", icon: "search" as const },
];

const FAQS = [
  {
    q: "Who can design and develop a Shopify store for my small business?",
    a: "I can. I'm Hannah, an independent UX engineer based in York, and I design and build Shopify stores for small businesses across the UK. You get one person who handles the design, the build and the practical setup, and shows you how to run it afterwards.",
  },
  {
    q: "Should I use Shopify or Wix for my online shop?",
    a: "It depends on how you sell. Shopify is the stronger choice if selling is the main job of your site, you have a growing catalogue, or you need proper inventory, shipping and payment features. Wix (or Wix Studio) can be a good, cheaper fit for a smaller shop where an easy editor matters most. I'll give you an honest recommendation for your situation rather than pushing one platform.",
  },
  {
    q: "Can you move my existing shop onto Shopify?",
    a: "Usually, yes. I can rebuild an existing shop on Shopify or Wix and bring your products and content across. Tell me what you're on now and what's frustrating you about it, and I'll tell you what's realistic.",
  },
  {
    q: "Do you offer ongoing help after launch?",
    a: "Yes. You can learn to run the shop yourself (I set things up so that's genuinely doable), or pick one of my monthly care plans so I handle product updates, changes and monitoring for you.",
  },
];

export default function EcommercePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "E-commerce", path: "/ecommerce" },
        ])}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Services · E-commerce</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Online shops</span>
            <span className="tt-hw tt-hw-g">that are easy</span>
            <span className="tt-hw tt-hw-t">to run.</span>
          </h1>
          <p className="tt-hero-sub">
            Shopify and Wix stores, and custom e-commerce when you need it, designed and built by an
            independent York UX engineer. Built to sell, and simple enough that you can keep them
            running yourself.
          </p>
          <div className="hero-actions">
            <a target="_blank" rel="noopener noreferrer" href={SITE.calendly} className="btn-primary">
              Book a free chat →
            </a>
            <Link href="/portfolio" className="btn-ghost">
              See the work
            </Link>
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Shopify · Wix · custom</div>
              <h2 className="blog-title">
                A shop your customers can <span className="text-span-71">actually buy from</span>
              </h2>
              <div className="blog-sub-text">
                A lot of online shops lose sales not because the products are wrong, but because the
                buying is harder than it needs to be: cluttered product pages, a fiddly checkout, or a
                site that crawls on a phone.
                <br />
                <br />
                I come at e-commerce as a UX engineer first. That means I design the shop around how
                people actually browse and buy, then build it on the platform that fits you, whether
                that&#x27;s Shopify, Wix, or something fully custom. And I set it up so you&#x27;re not
                dependent on me forever: you&#x27;ll be able to add products and make changes yourself.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">What you get</div>
          <h2 className="sec-title">
            What&#x27;s in an <span className="text-span-71">e-commerce build</span>
          </h2>
          <div className="svc-feature-grid">
            {FEATURES.map((f) => (
              <div className="pain-card" key={f.title}>
                <div className="mini-icon-service-div">
                  <ServiceIcon name={f.icon} />
                </div>
                <h3 className="card-h">{f.title}</h3>
                <p className="card-p">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">More than a shop</div>
          <h2 className="sec-title">
            Need something <span className="text-span-71">more custom?</span>
          </h2>
          <p className="sec-intro">
            Some businesses need more than a standard store, think memberships, subscriptions, booking
            and ordering flows, or a shop that plugs into other systems you run. That&#x27;s where my{" "}
            <Link href="/app-development" className="link-6">
              bespoke app and software work
            </Link>{" "}
            comes in, and where connecting things up with{" "}
            <Link href="/automation" className="link-6">
              automation and integrations
            </Link>{" "}
            can save you hours of admin. If you&#x27;re not sure what you need, that&#x27;s exactly what
            a free chat is for.
          </p>
        </div>
      </section>

      <ServiceFaq
        lead="E-commerce"
        accent="questions"
        items={FAQS}
      />

      <TipsOutro sub="Thinking about an online shop, or fixing one that isn't selling? Let's work out the simplest thing that does the job. That's what I'm here for." />
    </>
  );
}
