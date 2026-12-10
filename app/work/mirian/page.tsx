/* =============================================================================
   PAGE: Case study - Mirian  (route: /work/mirian)
   A short problem -> what I built -> how it works -> tech -> outcome case study,
   drawn from the full "Mirian: built for the worst day" news article. Reuses the
   shared tt-hero / sec-pain / svc-feature-grid patterns. CreativeWork + breadcrumb
   JSON-LD. DRAFT - wording is Hannah's to refine.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ServiceIcon } from "@/components/sections/services/ServiceIcon";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, creativeWorkJsonLd } from "@/lib/jsonLd";

const ARTICLE = "/news/mirian-building-a-debt-tracker-for-the-worst-day";

export const metadata = pageMetadata({
  title: "Mirian: A Shame-Free Debt Tracker | Case Study | Jorvik Web Dev",
  description:
    "A case study of Mirian, a calm, shame-free debt tracker for neurodivergent people, designed and built end to end by a York UX engineer.",
  path: "/work/mirian",
  ogImage: "/images/mirian-cover.webp",
});

const FEATURES = [
  {
    icon: "list" as const,
    title: "Payments that match real life",
    desc: "Not just paid or unpaid. You can log a payment as on time, late, short or overpaid, so an imperfect month still gets recorded honestly.",
  },
  {
    icon: "clock" as const,
    title: "The app holds the dates",
    desc: "Every debt has its due date logged, so that's one less thing to carry in your head on a hard day.",
  },
  {
    icon: "heart" as const,
    title: "A goal that moves toward you",
    desc: "A live 'debt free by' date sits where the scary total usually goes. Every payment you log pulls that date a little closer.",
  },
  {
    icon: "shield" as const,
    title: "Nothing is allowed to punish",
    desc: "No red, no streaks to break, no scolding copy. Calm jade and peach, plain English, and a readable typeface built for stressed eyes.",
  },
];

export default function MirianCaseStudyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/portfolio" },
          { name: "Mirian", path: "/work/mirian" },
        ])}
      />
      <JsonLd
        data={creativeWorkJsonLd({
          name: "Mirian: a shame-free debt tracker, built for the worst day",
          description:
            "A case study of Mirian, a calm, shame-free debt tracker for neurodivergent people, designed and built end to end.",
          path: "/work/mirian",
          image: "/images/mirian-cover.webp",
          datePublished: "2026-09-28",
          keywords: [
            "case study",
            "web app development",
            "bespoke software",
            "accessible design",
            "neurodivergent UX",
            "debt tracker",
          ],
          about: {
            name: "Mirian",
            description:
              "A calm, shame-free debt tracker for neurodivergent people, designed for your worst day, not your best.",
            applicationCategory: "FinanceApplication",
          },
        })}
      />

      {/* --- Hero: tight summary --- */}
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Case study · My own app</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Mirian</span>
            <span className="tt-hw tt-hw-g">a debt tracker</span>
            <span className="tt-hw tt-hw-t">for the worst day</span>
          </h1>
          <p className="tt-hero-sub">
            Mirian is one of my own apps, built under Sael North. It&#x27;s a calm, shame-free debt
            tracker for neurodivergent people, designed around a single question: what does this app
            do on someone&#x27;s worst day? I designed and built it end to end, and it&#x27;s now in
            beta with real users.
          </p>
          <div className="svc-hero-meta">
            <span className="svc-popular">Design &amp; build</span>
            <span className="svc-price-note">Live in beta</span>
          </div>
          <div className="tt-hero-visual">
            <img
              src="/images/mirian-cover.webp"
              alt="A montage of the Mirian debt tracker app screens"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      {/* --- The problem --- */}
      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The problem</div>
          <h2 className="sec-title">
            The gap isn&#x27;t awareness, it&#x27;s <span className="text-span-71">shame</span>
          </h2>
          <p className="sec-intro">
            The debt trackers I could find were built for people who already feel fine about their
            debt. Big red totals, streaks you could break, notifications that told me off. They
            assumed you were organised and calm, and if you weren&#x27;t, they made sure you knew it.
          </p>
          <p className="sec-intro">
            But research from StepChange and Equifax (2025) found that 97% of neurodivergent people
            said it made their debt harder to manage, and most went quiet rather than ask for help,
            held back by overwhelm, anxiety and stigma. People know they&#x27;re struggling and know
            help exists. The barrier isn&#x27;t information. It&#x27;s shame. So the brief was never a
            tidier spreadsheet. Mirian had to lower the demand, not raise it.
          </p>
        </div>
      </section>

      {/* --- What I built --- */}
      <section className="sec-pain">
        <div className="wrap">
          <div className="eyebrow">What I built</div>
          <h2 className="sec-title">
            Designed for the <span className="hl-green">worst day</span>
          </h2>
          <p className="sec-intro">
            Every decision started from that worst-day question. If the app works on the day
            you&#x27;ve missed a payment and can&#x27;t face the number, it&#x27;ll work on the good
            days too.
          </p>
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

      {/* --- The tech --- */}
      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The tech</div>
          <h2 className="sec-title">
            Built end to end, <span className="text-span-71">myself</span>
          </h2>
          <p className="sec-intro">
            Under the bonnet, Mirian is a web app built with Next.js, TypeScript and Tailwind CSS,
            with Supabase for the database and NextAuth for logins. Financial information is about as
            personal as data gets, so each user&#x27;s data is locked down with row-level security,
            which means nobody can see anyone else&#x27;s records.
          </p>
          <p className="sec-intro">
            Just as important was deciding what not to build. Gamification, AI-drafted emails to
            creditors and a support-worker login were all parked. Building on my own, with no outside
            funding, every feature had to earn its place before the basics were solid.
          </p>
        </div>
      </section>

      {/* --- Outcome --- */}
      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Where it is now</div>
              <h2 className="blog-title">
                <strong>In beta, with real people logging real payments</strong>
              </h2>
              <div>
                <div className="blog-sub-text">
                  Mirian is in beta now, and I&#x27;m learning a lot from the people using it. Next on
                  the list are a creditor contact directory, a clearer view of overdrafts, and a
                  mobile version to sit alongside the web app.
                  <br />
                  <br />
                  You can read the full story behind it, including the StepChange and Equifax
                  research and why the name comes from Tolkien&#x27;s Sindarin, in{" "}
                  <Link href={ARTICLE} className="link-6">
                    the full article
                  </Link>
                  . And if you&#x27;d like an app or a website built with the same care, here&#x27;s
                  how I approach{" "}
                  <Link href="/app-development" className="link-6">
                    app development
                  </Link>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TipsOutro sub="Mirian started with a hard question and a lot of care. If you've got an idea for an app, or a website that needs the same thinking, that's what I'm here for." />
    </>
  );
}
