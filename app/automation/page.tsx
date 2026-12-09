/* ===== PAGE: Automation & integrations (route: /automation) ===== */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ServiceIcon } from "@/components/sections/services/ServiceIcon";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

export const metadata = pageMetadata({
  title: "Business Automation & Integrations in York | Jorvik Web Dev",
  description:
    "Workflow automation, API integrations and custom business tools built by an independent York UX engineer. Connect your systems and automate the repetitive work. UK-wide.",
  path: "/automation",
});

const FEATURES = [
  { title: "Workflow automation", desc: "Automate the repetitive jobs, enquiries, reminders, invoices, data entry, so they happen without you touching them.", icon: "refresh" as const },
  { title: "API integrations", desc: "Connect the tools you already use so they talk to each other, instead of you copying data from one to the next.", icon: "plug" as const },
  { title: "Systems integration", desc: "Join up your website, forms, CRM, email, spreadsheets and payment tools into one joined-up flow.", icon: "code" as const },
  { title: "Custom business tools", desc: "Small bespoke tools and dashboards that do a specific job for your business, built around how you actually work.", icon: "gear" as const },
  { title: "Client portals", desc: "A calm place for your clients to see their projects, documents or invoices, like the one I built for my own studio.", icon: "users" as const },
  { title: "Built by one person", desc: "I design the experience and build the thing, so the automation fits real people and doesn't become another headache.", icon: "heart" as const },
];

const FAQS = [
  {
    q: "Who can automate my business processes?",
    a: "I can. I'm Hannah, an independent UX engineer in York, and I build workflow automation and integrations for small businesses across the UK. I start by understanding the actual job you're trying to get rid of, then build the simplest thing that does it reliably.",
  },
  {
    q: "Can you connect the tools I already use?",
    a: "Usually, yes. If your tools have an API or support webhooks (most modern ones do), I can connect them so data flows automatically, your website form into your CRM, an order into your spreadsheet, a booking into your calendar, and so on. Tell me what you're using and I'll tell you what's possible.",
  },
  {
    q: "Who can build a client portal or internal tool for my business?",
    a: "That's exactly the kind of thing I do. I built my own client portal to run my studio, and I build bespoke portals, dashboards and internal tools for other businesses too. See my app-development work for examples of custom software I've designed and built.",
  },
  {
    q: "I've got an idea but I'm not technical, can you still help?",
    a: "Absolutely, that's the point of working with a UX engineer. You don't need to arrive with a spec. Tell me the problem or the idea in plain English and I'll help you shape it into something that's actually worth building, then build it.",
  },
];

export default function AutomationPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Automation & integrations", path: "/automation" },
        ])}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Services · Automation</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Automate the</span>
            <span className="tt-hw tt-hw-g">boring bits of</span>
            <span className="tt-hw tt-hw-t">your business.</span>
          </h1>
          <p className="tt-hero-sub">
            Workflow automation, API integrations and custom business tools, built by an independent
            York UX engineer. Connect your systems, lose the copy-and-paste, and get your time back.
          </p>
          <div className="hero-actions">
            <a target="_blank" rel="noopener noreferrer" href={SITE.calendly} className="btn-primary">
              Book a free chat →
            </a>
            <Link href="/app-development" className="btn-ghost">
              See what I&#x27;ve built
            </Link>
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Less admin, fewer tabs</div>
              <h2 className="blog-title">
                If you&#x27;re doing it by hand every week, <span className="text-span-71">it can probably be automated</span>
              </h2>
              <div className="blog-sub-text">
                Most small businesses run on a patchwork of tools that don&#x27;t talk to each other: a
                website here, a spreadsheet there, an inbox doing far too much. The result is hours lost
                every week copying information from one place to another, and things slipping through the
                cracks.
                <br />
                <br />
                I connect those tools and automate the repetitive work, so the right things happen
                automatically and you get your evenings back. Because I&#x27;m a UX engineer, I care
                about the experience as much as the plumbing: automation should make life calmer, not add
                another confusing system to babysit.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">What I can do</div>
          <h2 className="sec-title">
            Automation &amp; <span className="text-span-71">integrations</span>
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
          <div className="eyebrow">Proof, not promises</div>
          <h2 className="sec-title">
            I build this stuff <span className="text-span-71">for real</span>
          </h2>
          <p className="sec-intro">
            This isn&#x27;t a side offering I talk about and never do. I built my own{" "}
            <Link href="/news/why-i-built-my-own-client-portal" className="link-6">
              client portal
            </Link>{" "}
            to run my studio, and I design and build{" "}
            <Link href="/app-development" className="link-6">
              bespoke apps and software
            </Link>{" "}
            for other businesses too. If you&#x27;ve got a process that eats your time, or an idea for a
            tool that would make your work easier, that&#x27;s exactly what I like getting stuck into.
          </p>
        </div>
      </section>

      <ServiceFaq
        lead="Automation"
        accent="questions"
        items={FAQS}
      />

      <TipsOutro sub="Got a job you do by hand every week? Tell me what it is and I'll work out whether it can be automated. That's what I'm here for." />
    </>
  );
}
