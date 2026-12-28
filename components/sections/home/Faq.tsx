/* ===== COMPONENT: Faq (home) - port of index.html <section class="sec-faq"> =====
   Questions render from FAQS so the visible Q&A and the FAQPage structured data
   (for search + AI answer engines) can never drift apart. */

import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/jsonLd";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Do you build websites for small local businesses in York?",
    a: "Yes, that's exactly who I build for. I'm a York-based UX engineer and I love helping local small businesses get online with a site that's genuinely theirs. No project is too small, and I work with businesses right across the UK too, so being local is a lovely bonus rather than a requirement.",
  },
  {
    q: "Which web designer is best for a small business?",
    a: "Usually an independent designer who gets that you're also the receptionist, the bookkeeper and the one who remembers the milk. I build right-sized websites for small UK businesses in plain English, with fixed pricing, SEO and training included so you're never stuck. If you want one person who'll scope it sensibly and not sell you things you don't need, that's exactly who I build for.",
  },
  {
    q: "How do I find a reliable web designer near me?",
    a: "Shortlist a few rather than picking on distance alone, then compare them on real proof points: past work you can actually look at, genuine reviews, clear pricing on their site, whether they explain things in plain English, and whether you'll own and be able to run the site afterwards. I'm a York-based UX engineer, so we can meet locally if you'd like, and I work with small businesses right across the UK over video calls too.",
  },
  {
    q: "How do I compare web designers?",
    a: "Score each one against the same proof points so you're comparing like with like: their past work, whether their platform fits what you need, how clear and all-in their pricing is, who actually does the work (one person or a rotating team), and whether SEO, training and after-launch support are included. With me you get one person from start to finish, honest fixed pricing, SEO and training built in, and optional care plans once you're live.",
  },
  {
    q: "What should I budget for a web designer?",
    a: "For a small business website in the UK you'll often see quotes of around £1,500 to £5,000. Mine start lower and are listed clearly: FastTrack from £495 and a Brochure site from £795, with e-commerce, apps and bigger builds quoted per project after a free chat. Every price includes the SEO basics and training. FastTrack is split simply, half to book and half at launch, and bigger projects can be spread over 2 to 6 months, so there are no surprise invoices.",
  },
  {
    q: "How long does a website take to build?",
    a: "FastTrack sites go live within 7 working days. Brochure builds typically take 2 to 4 weeks; custom projects 4 to 8 weeks depending on features. You'll get an honest timeline upfront, and I stick to it.",
  },
  {
    q: "I'm not very tech-savvy. Will you guide me through it?",
    a: "Completely. I know tech can feel overwhelming, so I keep things simple and jargon-free, explain every step, and answer whatever you need along the way. You won't be left to figure anything out on your own, and training is included so you feel confident once your site is live.",
  },
  {
    q: "Can you design a website that matches my brand?",
    a: "Of course. Your website should feel like you. Share your story, your colours and the vibe you're after, and I'll bring it to life online, checking in as we go so it ends up genuinely yours rather than a template with your logo dropped on top.",
  },
  {
    q: "What is UX engineering, and why does it matter for my website?",
    a: "UX engineering means I design the experience and build it myself, rather than handing a pretty design to someone else to code. In plain terms, it's about making your site easy and pleasant to use, so visitors quickly find what they need and are more likely to get in touch or buy. Good UX quietly does a lot of your selling for you.",
  },
  {
    q: "Is SEO really included, or is that a sneaky upsell?",
    a: "Really included. Structured headings, schema markup, image optimisation, meta titles and descriptions come as standard with every build. I don't think you should pay extra for the basics being done properly.",
  },
  {
    q: "Will I be able to update the site myself?",
    a: "Yes, that's the whole point. A friendly training session is included with every Brochure package or above, and I build on platforms whose editors are genuinely easy for non-techy humans, so you're never dependent on me.",
  },
  {
    q: "Do you also build bespoke software and apps?",
    a: "Yes. Alongside websites I design and build web apps and bespoke software, from a custom booking system or client portal to a one-off tool that solves a specific headache in your business. Tell me the problem in plain English and I'll help shape it into something worth building, then build it.",
  },
  {
    q: "Can you improve my existing site without starting from scratch?",
    a: "Absolutely, and often that's the smart option. Start with a UX Snapshot (£195) for a friendly second opinion, or SEO Repair (from £345) if Google's ignoring you. I can refresh the design, improve the user experience or add features while keeping what already works, so you don't have to rebuild from scratch.",
  },
  {
    q: "Do you offer support and maintenance after launch?",
    a: "Yes. I offer monthly care plans from £25 a month that keep your site secure, updated and improving, from software updates to small content tweaks, so you can get on with running your business while I handle the techy bits.",
  },
  {
    q: "How do I get started?",
    a: "Nice and easy. Book a free, no-pressure chat or drop me an email, tell me a bit about your business and what you need, and I'll point you to the right fit. No jargon, no hard sell, just a friendly conversation about what would actually help.",
  },
];

export function Faq() {
  return (
    <section className="sec-faq">
      <JsonLd data={faqJsonLd(FAQS)} />
      <div className="wrap">
        <div className="eyebrow">Questions, answered honestly</div>
        <h2 className="sec-title">Good things <span className="hl-teal">to know</span></h2>
        <div className="faq-list">
          {FAQS.map((f) => (
            <div className="faq-item" key={f.q}>
              <div className="faq-q">{f.q}<span className="faq-plus">+</span></div>
              <div className="faq-a">
                <p className="faq-a-p">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
