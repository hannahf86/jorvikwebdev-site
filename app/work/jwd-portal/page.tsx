/* =============================================================================
   PAGE: Case study - JWD Client Portal  (route: /work/jwd-portal)
   A short problem -> what I built -> how it works -> tech -> outcome case study,
   drawn from the full "Why I built my own client portal" news article. Reuses the
   shared tt-hero / sec-pain / svc-feature-grid patterns. CreativeWork + breadcrumb
   JSON-LD. DRAFT - wording is Hannah's to refine.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ServiceIcon } from "@/components/sections/services/ServiceIcon";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, creativeWorkJsonLd } from "@/lib/jsonLd";

const ARTICLE = "/news/why-i-built-my-own-client-portal";

export const metadata = pageMetadata({
  title: "The JWD Client Portal | Case Study | Jorvik Web Dev",
  description:
    "A case study of the JWD Client Portal: a bespoke client and project tool, designed around how one studio actually works and built in about four weeks.",
  path: "/work/jwd-portal",
  ogImage: "/images/client-portal-cover.webp",
});

const FEATURES = [
  {
    icon: "route" as const,
    title: "A path that fits each project",
    desc: "New projects get the stages and milestones they actually need. A quick brochure site gets a short path; a bigger build gets more checkpoints. Nothing is forced into a template.",
  },
  {
    icon: "users" as const,
    title: "One link for every client",
    desc: "Clients are invited project by project. No public sign-up, no profile to set up. One login, and your project is there.",
  },
  {
    icon: "report" as const,
    title: "Files and invoices in one place",
    desc: "Logos, photos and documents upload straight to the project, and invoices live alongside the work, so nothing gets lost in an inbox.",
  },
  {
    icon: "shield" as const,
    title: "Private by default",
    desc: "Access is role-based. You see your own project and nothing else, and when a project finishes its data is archived, then cleared after two years.",
  },
];

export default function PortalCaseStudyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/portfolio" },
          { name: "JWD Client Portal", path: "/work/jwd-portal" },
        ])}
      />
      <JsonLd
        data={creativeWorkJsonLd({
          name: "The JWD Client Portal: one calm place for every project",
          description:
            "A case study of the JWD Client Portal, a bespoke client and project tool designed around how one studio actually works.",
          path: "/work/jwd-portal",
          image: "/images/client-portal-cover.webp",
          datePublished: "2026-09-12",
          keywords: [
            "case study",
            "client portal",
            "web app development",
            "bespoke software",
            "workflow automation",
            "custom build",
          ],
          about: {
            name: "JWD Client Portal",
            description:
              "A bespoke client and project portal: one place for each project, files, tasks, invoices and automatic reminders.",
            applicationCategory: "BusinessApplication",
          },
        })}
      />

      {/* --- Hero: tight summary --- */}
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Case study · My own app</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">The JWD</span>
            <span className="tt-hw tt-hw-g">Client Portal</span>
            <span className="tt-hw tt-hw-t">one calm place</span>
          </h1>
          <p className="tt-hero-sub">
            Running projects used to mean four different tools, a busy inbox and a worrying amount of
            my own memory. So I built the JWD Client Portal: one place where every project lives, for
            me and for my clients. I designed it around how my brain actually works and had the first
            working version in daily use in about four weeks.
          </p>
          <div className="svc-hero-meta">
            <span className="svc-popular">Design &amp; build</span>
            <span className="svc-price-note">In daily use</span>
          </div>
          <div className="tt-hero-visual">
            <img
              src="/images/client-portal-cover.webp"
              alt="A montage of the JWD Client Portal screens"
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
            The problem wasn&#x27;t the tools, it was the <span className="text-span-71">fit</span>
          </h2>
          <p className="sec-intro">
            Most project management software is built for teams: lots of people, lots of handoffs,
            lots of meetings about the meetings. I&#x27;m a one-woman studio working with small
            businesses, and I needed something much simpler. One place per project, one place for
            clients to send me files, one place to see what&#x27;s due, one place for invoices.
          </p>
          <p className="sec-intro">
            Instead I had four tools doing overlapping jobs, none of them talking to each other, and
            me in the middle copying things across. The other problem was rigidity: off-the-shelf
            tools love a template, but a five-page brochure site and a big CMS build don&#x27;t follow
            the same steps at all. The brief I wrote for myself was short. One system, flexible for
            each project, simple enough that a client could use it without a tutorial.
          </p>
        </div>
      </section>

      {/* --- What I built --- */}
      <section className="sec-pain">
        <div className="wrap">
          <div className="eyebrow">What I built</div>
          <h2 className="sec-title">
            Designed around how clients <span className="hl-green">actually work</span>
          </h2>
          <p className="sec-intro">
            The portal was built to be handed to a client from day one. It follows the same design
            thinking I bring to websites: clear priorities, plain wording, and nothing important
            buried in a wall of text.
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
            Four weeks from sketch to <span className="text-span-71">daily use</span>
          </h2>
          <p className="sec-intro">
            It&#x27;s a custom web app built with Next.js and TypeScript, with Supabase handling the
            database and secure logins, Resend sending the emails, and Vercel hosting it all. The
            design decisions, the structure and the reasons behind every screen were mine, worked out
            on paper before any code was written.
          </p>
          <p className="sec-intro">
            Because I built it, I can change it. When a project needs something the portal
            doesn&#x27;t do yet, I don&#x27;t wait for a software company to add it to a roadmap. I
            just add it. That&#x27;s the real advantage of a bespoke tool over an off-the-shelf one.
          </p>
        </div>
      </section>

      {/* --- Outcome --- */}
      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">What changed</div>
              <h2 className="blog-title">
                <strong>Four tools became one</strong>
              </h2>
              <div>
                <div className="blog-sub-text">
                  The portal is now in daily use across eight live client projects. By my own rough
                  estimate it gives me back somewhere between five and ten hours a week, time
                  I&#x27;d far rather spend designing and building than chasing files. For clients,
                  the change is quieter but just as real: you always know where your project is,
                  what&#x27;s next, and what&#x27;s needed from you.
                  <br />
                  <br />
                  You can read the full story in{" "}
                  <Link href={ARTICLE} className="link-6">
                    the full article
                  </Link>
                  . If you&#x27;d like a bespoke tool of your own, here&#x27;s how I approach{" "}
                  <Link href="/app-development" className="link-6">
                    app development
                  </Link>{" "}
                  and{" "}
                  <Link href="/automation" className="link-6">
                    automation
                  </Link>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TipsOutro sub="The portal came from one studio's real frustrations, solved properly. If a tangle of tools is slowing you down, that's exactly the sort of thing I can build for you." />
    </>
  );
}
