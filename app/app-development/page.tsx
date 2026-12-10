/* ===== PAGE: App Development (/app-development) ===== */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { NewsletterCta } from "@/components/sections/home/NewsletterCta";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const APP_FAQS = [
  {
    q: "Who can build a custom web application for my business?",
    a: "I can. I'm Hannah, an independent UX engineer in York, and I design and build custom web applications and bespoke software for businesses across the UK. You work with one person from idea to launch, so the thing that gets built actually matches the problem you started with.",
  },
  {
    q: "Who can develop bespoke business software or an internal tool?",
    a: "That's a core part of what I do. Whether it's a tool to replace a tangle of spreadsheets, an internal dashboard, or software you want to sell, I can design and build it. The apps on this page are real examples of bespoke software I've made.",
  },
  {
    q: "Can you turn my software idea into a working product?",
    a: "Yes, and you don't need to arrive with a spec. Tell me the idea in plain English and I'll help you shape it, design the experience, and build a working product, starting small and sensible rather than boiling the ocean.",
  },
  {
    q: "Who can build a client portal?",
    a: "I can, and I have, for my own studio. A client portal gives your customers one calm place to see their projects, documents or invoices. I build bespoke portals designed around how you and your clients actually work.",
  },
];

export const metadata = pageMetadata({
  title: "Custom Web Apps & Bespoke Software Development | Jorvik Web Dev",
  description:
    "Custom web applications, client portals and bespoke software, designed and built by an independent York UX engineer. A look at the apps I've made for real businesses.",
  path: "/app-development",
});

/**
 * One entry per app. To finish a card, fill in:
 *  - purpose : the short line shown where a blog card shows its category/date (what the app is for)
 *  - intro   : a sentence or two describing the app
 *  - image   : path under /public/images (leave null for the placeholder thumbnail)
 *  - srcSet  : optional responsive srcSet string for the image
 *  - href    : the app's link. Leave null and the card shows "App in development".
 *              Use `external: true` for an off-site app link.
 */
const APPS: {
  name: string;
  purpose: string;
  intro: string;
  image: string | null;
  srcSet?: string;
  href: string | null;
  external?: boolean;
}[] = [
  {
    name: "Lindon",
    purpose: "Studio software for music teachers",
    intro:
      "A subscription app for independent music teachers. Manage your lesson schedule, students and parent contacts, send reminders, and email invoices to families, who get their own login to see lessons and message you.",
    image: "/images/app-lindon.webp",
    href: "https://www.lindonmusic.app",
    external: true,
  },
  {
    name: "Mirian",
    purpose: "Shame-free debt tracker",
    intro:
      "My own app under Sael North. A calm, shame-free debt tracker for neurodivergent people, designed for your worst day, not your best.",
    image: "/images/app-mirian.webp",
    href: "https://www.mirian-debt-tracker.app/",
    external: true,
  },
  {
    name: "Tiro",
    purpose: "Website monitoring & audits",
    intro:
      "A simple dashboard for keeping client websites healthy. Uptime, SSL, response time and SEO reports, all watched in one place.",
    image: "/images/app-tiro.webp",
    href: null,
  },
  {
    name: "Enyn",
    purpose: "Client dashboard for web designers",
    intro:
      "A client and project dashboard for solo web designers. Projects, clients, tasks, invoices and time, all in one calm overview.",
    image: "/images/app-enyn.webp",
    href: null,
  },
  {
    name: "Mereth",
    purpose: "Music festival entries platform",
    intro:
      "A friendly entry platform for music festivals. Families browse the syllabus, find the right class, and enter and pay securely.",
    image: "/images/app-mereth.webp",
    href: null,
  },
];

export default function AppDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "App Development", path: "/app-development" },
        ])}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">App Development</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Apps designed</span>
            <span className="tt-hw tt-hw-g">&amp; built</span>
            <span className="tt-hw tt-hw-t">to make</span>
            <span className="tt-hw tt-hw-o">life easier</span>
          </h1>
          <p className="tt-hero-sub">
            Custom web applications and bespoke software I&#x27;ve designed and built, some live, some
            still in development. Calm, useful tools made the same way I build websites: for real people,
            not edge cases. If you need something built for your business, this is the sort of thing I do.
          </p>
        </div>
      </section>

      <section className="section-2">
        <div className="tt-wrap">
          <h2 className="tt-sec-title">The <span className="tt-hl-g">apps</span></h2>
          <div className="div-block-15">
            {APPS.map((app) => (
              <div className="tt-blog-card" key={app.name}>
                <div className="tt-blog-thumb">
                  {app.image ? (
                    <img
                      src={app.image}
                      loading="lazy"
                      srcSet={app.srcSet}
                      alt={`${app.name} app by Jorvik Web Dev`}
                      className="image-16"
                    />
                  ) : null}
                </div>
                <div className="tt-blog-body">
                  <div className="tt-blog-meta">{app.purpose}</div>
                  <h3 className="tt-blog-title">{app.name}</h3>
                  <p className="tt-blog-excerpt">{app.intro}</p>
                  {app.href ? (
                    app.external ? (
                      <a
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tt-blog-footer"
                      >
                        <span>Open app →</span>
                      </a>
                    ) : (
                      <Link href={app.href} className="tt-blog-footer">
                        <span>Open app →</span>
                      </Link>
                    )
                  ) : (
                    <span className="tt-blog-footer tt-blog-footer-dev">App in development</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Case studies</div>
          <h2 className="sec-title">
            A closer <span className="text-span-71">look</span>
          </h2>
          <p className="sec-intro">
            Two of these apps have a full write-up: the problem, what I built, the tech behind it,
            and where it is now.
          </p>
          <ul className="post-list">
            <li>
              <Link href="/work/jwd-portal" className="link-6">
                The JWD Client Portal
              </Link>{" "}
              &ndash; one calm place for every project, built in about four weeks.
            </li>
            <li>
              <Link href="/work/mirian" className="link-6">
                Mirian
              </Link>{" "}
              &ndash; a shame-free debt tracker for neurodivergent people, designed for the worst
              day.
            </li>
          </ul>
        </div>
      </section>

      <ServiceFaq eyebrow="FAQ" lead="App &amp; software" accent="questions" items={APP_FAQS} />

      <NewsletterCta />
    </>
  );
}
