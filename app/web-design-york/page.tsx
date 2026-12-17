/* ===== PAGE: Web design in York (route: /web-design-york) =====
   Local landing page targeting "web design York" and "web development York".
   Reuses the shared tt-hero / blog-sec / svc-feature-grid styles and the
   ServiceFaq + TipsOutro components. All prices and projects come from the
   repo (lib/services.ts, the homepage reel and the /work case studies). */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ServiceIcon } from "@/components/sections/services/ServiceIcon";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonLd";

export const metadata = pageMetadata({
  title: "Web Design in York for Small Businesses | Jorvik Web Dev",
  description:
    "Web design and development in York for small businesses. I build fast, friendly websites, online shops and web apps with clear prices and no jargon. Book a free chat.",
  path: "/web-design-york",
});

const SERVICES = [
  {
    title: "FastTrack website",
    price: "From £495",
    desc: "A fast, focused launch with the essentials done properly, live in about a week.",
    href: "/services/fasttrack",
    icon: "pages" as const,
  },
  {
    title: "Brochure website",
    price: "From £795",
    desc: "More room, an easy content system and the integrations you need, for a site that really works for you.",
    href: "/services/brochure",
    icon: "cms" as const,
  },
  {
    title: "Online shops",
    price: "Get in touch",
    desc: "Shopify and Wix stores, or custom e-commerce, set up so you can run them yourself.",
    href: "/ecommerce",
    icon: "cart" as const,
  },
  {
    title: "Web apps & software",
    price: "Get in touch",
    desc: "Bespoke tools built around how your business actually works, when off-the-shelf won't do.",
    href: "/app-development",
    icon: "code" as const,
  },
  {
    title: "SEO Repair",
    price: "From £345",
    desc: "Find out why your site isn't ranking in York and beyond, then fix it. No jargon, no tie-in.",
    href: "/services/seo-repair",
    icon: "search" as const,
  },
  {
    title: "Website care plans",
    price: "From £25/mo",
    desc: "Keep your site monitored, secure and updated after launch, with priority access to me.",
    href: "/services/watch",
    icon: "shield" as const,
  },
];

const FAQS = [
  {
    q: "Do you offer web design in York?",
    a: "Yes. I'm Hannah, an independent web designer and developer based in York, and I design and build websites for small businesses here in York and across the UK. You work with one person from the first chat to launch, with training included so you can run the site yourself.",
  },
  {
    q: "What is the difference between a web designer and a web developer?",
    a: "A designer plans how a site looks and works, and a developer builds it. I do both. I research, design and build your site myself, so nothing gets lost in a handover between two people, and you have one person to talk to the whole way through.",
  },
  {
    q: "How much does a website cost in York?",
    a: "It depends on what you need, but my prices are clear and on the site. A FastTrack website starts from £495, a larger Brochure website from £795, and SEO Repair from £345. Online shops, web apps and bespoke software are quoted for you, so you always know the cost before anything starts.",
  },
  {
    q: "Can you help if I'm not based in York?",
    a: "Absolutely. I'm in York, but I work with small businesses right across the UK. Most of the work happens over video calls and email, so where you are makes no difference to how we work together.",
  },
  {
    q: "How long does a new website take?",
    a: "A FastTrack website can be live in about a week once I have your words and images. Larger sites with more pages, a content system or an online shop take longer, and I'll give you a realistic timeline in our first chat.",
  },
  {
    q: "Will my website be found on Google?",
    a: "The SEO groundwork is built into every site I make, so your pages are set up to be found from day one. If you already have a site that isn't ranking, my SEO Repair service finds out why and fixes it.",
  },
  {
    q: "Do you do web development in York as well as design?",
    a: "Yes. I'm a web designer and developer, so as well as designing how your site looks, I handle the web development: building it properly, making it fast, and connecting the tools and features you need. If you've been looking for web developers in York who also care about design, that's exactly what I do.",
  },
  {
    q: "Are you a web development company in York?",
    a: "I'm an independent web developer in York rather than a big agency, so you get the person doing the work, not an account manager. You still get everything a web development company offers, from the design and the build to the SEO groundwork and ongoing support, just without the overheads or the hand-offs.",
  },
];

export default function WebDesignYorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Web design in York", path: "/web-design-york" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: "Web design and development in York",
          description:
            "Web design and development for small businesses in York and across the UK: websites, online shops, web apps and bespoke software, with clear prices and no jargon.",
          path: "/web-design-york",
          serviceType: "Web design and development",
        })}
      />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Web design · York, UK</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Web design and development</span>
            <span className="tt-hw tt-hw-g">in York.</span>
          </h1>
          <p className="tt-hero-sub">
            Looking for web design and development in York? I&#x27;m Hannah, a web designer and
            developer, and I design and build fast, friendly websites, online shops and web apps for
            small businesses in York and across the UK. Clear prices, no jargon, and training always
            included so you can run it yourself.
          </p>
          <div className="hero-actions">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://calendly.com/hannah-jwd/30min"
              className="btn-primary"
            >
              Book a free chat →
            </a>
            <a href="#services" className="btn-ghost">
              See prices
            </a>
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Who I help</div>
              <h2 className="blog-title">
                Websites for <span className="text-span-71">small businesses in York</span>
              </h2>
              <div className="blog-sub-text">
                I work with small businesses, sole traders and startups: shops and cafes, trades,
                therapists and clinics, charities and anyone who needs a website that brings in
                enquiries and is easy to run.
                <br />
                <br />
                If you&#x27;ve been let down by a website before, or put off by jargon and surprise
                invoices, this is the opposite of that. You work with one person from the first chat
                to launch day, everything is explained in plain English, and I show you how to run
                your own site afterwards.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <figure className="york-figure">
            <img
              src="/images/york-minster-cathedral-view.webp"
              srcSet="/images/york-minster-cathedral-view-p-500.webp 500w, /images/york-minster-cathedral-view-p-800.webp 800w, /images/york-minster-cathedral-view-p-1080.webp 1080w, /images/york-minster-cathedral-view.webp 1542w"
              sizes="(max-width: 600px) 86vw, 340px"
              width={1542}
              height={2048}
              loading="lazy"
              alt="York Minster, in the heart of York where I design and build websites for small businesses"
              className="york-img"
            />
            <figcaption className="york-cap">
              Proudly based in York, working with small businesses here and right across the UK.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="services" className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Services &amp; prices</div>
          <h2 className="sec-title">
            Clear prices, <span className="text-span-71">on the website</span>
          </h2>
          <div className="svc-feature-grid">
            {SERVICES.map((s) => (
              <div className="pain-card" key={s.title}>
                <div className="mini-icon-service-div">
                  <ServiceIcon name={s.icon} />
                </div>
                <h3 className="card-h">
                  <Link href={s.href} className="price-name-link">
                    {s.title}
                  </Link>
                </h3>
                <p className="card-p">
                  <strong>{s.price}.</strong> {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">How I work</div>
          <h2 className="sec-title">
            Simple, and <span className="text-span-71">pressure-free</span>
          </h2>
          <p className="sec-intro">
            It starts with a free chat, then I put together a clear plan and quote so you know exactly
            what you&#x27;re getting and what it costs before anything begins. Once you&#x27;re happy, I
            design your site, build and test it properly, then hand it over with friendly training so
            you feel confident running it yourself. From the first chat to launch, it&#x27;s just you
            and me, with no jargon and no disappearing act afterwards.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Recent work</div>
          <h2 className="sec-title">
            Sites I&#x27;ve <span className="text-span-71">designed and built</span>
          </h2>
          <p className="sec-intro">
            Recent work includes websites for Feel Good Menopause, The Beautiful Wardrobe Company,
            Ninefold distillery, Marginalia bookshop and Hollow Ash glamping, plus bespoke software
            like Lindon for music teachers. You can see more in my{" "}
            <Link href="/portfolio" className="link-6">
              portfolio
            </Link>
            , or read the full story behind{" "}
            <Link href="/work/mirian" className="link-6">
              Mirian, a debt tracker built for the worst day
            </Link>{" "}
            and{" "}
            <Link href="/work/jwd-portal" className="link-6">
              my own client portal
            </Link>
            .
          </p>
        </div>
      </section>

      <ServiceFaq lead="Web design in York," accent="answered" items={FAQS} />

      <TipsOutro sub="Thinking about a new website, or fixing one that isn't working? Let's have a free chat and work out the simplest thing that does the job. That's what I'm here for." />
    </>
  );
}
