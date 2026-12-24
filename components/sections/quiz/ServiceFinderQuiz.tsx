"use client";

/* =============================================================================
   COMPONENT: ServiceFinderQuiz (client)
   An interactive "which service do you need?" quiz for /find-my-web-design-service.
   Five questions tally weights across five service categories; the highest wins
   and the result card points to the matching service page plus a free chat.
   Animations are CSS-driven (see find-my-web-design-service.css) and respect
   prefers-reduced-motion. No external dependencies.
   ============================================================================= */

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";

type Cat = "web" | "ux" | "seo" | "maint" | "digital";

type Option = { label: string; weights: Partial<Record<Cat, number>> };
type Question = { q: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    q: "What's the main thing on your mind right now?",
    options: [
      { label: "I need a brand-new website", weights: { web: 3 } },
      { label: "My site isn't bringing in enquiries", weights: { ux: 2, seo: 1 } },
      { label: "I'm not showing up on Google", weights: { seo: 3 } },
      { label: "My site's fine, I just want it looked after", weights: { maint: 3 } },
      { label: "I've a bigger idea: an app, booking system or tool", weights: { digital: 3 } },
    ],
  },
  {
    q: "Where are you starting from?",
    options: [
      { label: "I don't have a website yet", weights: { web: 2 } },
      { label: "I've got one, but it needs replacing", weights: { web: 2 } },
      { label: "I've got one that needs improving", weights: { ux: 2, seo: 1 } },
      { label: "I've got one I'm happy with", weights: { maint: 2, seo: 1 } },
    ],
  },
  {
    q: "What matters most to you right now?",
    options: [
      { label: "Getting online quickly", weights: { web: 2 } },
      { label: "Being found on Google", weights: { seo: 2 } },
      { label: "Understanding why visitors don't get in touch", weights: { ux: 3 } },
      { label: "Keeping everything current and secure", weights: { maint: 3 } },
      { label: "Building something custom", weights: { digital: 3 } },
    ],
  },
  {
    q: "What would make this worth it?",
    options: [
      { label: "More enquiries and sales", weights: { seo: 2, ux: 1 } },
      { label: "Looking professional and credible", weights: { web: 2 } },
      { label: "Knowing what my customers actually want", weights: { ux: 3 } },
      { label: "One less thing to worry about", weights: { maint: 2 } },
      { label: "Bringing an idea to life", weights: { digital: 2 } },
    ],
  },
  {
    q: "And the timing?",
    options: [
      { label: "As soon as possible", weights: { web: 1 } },
      { label: "Over the next month or so", weights: { web: 1, seo: 1 } },
      { label: "No rush, I want it done thoroughly", weights: { ux: 2 } },
      { label: "It's an ongoing thing", weights: { maint: 2 } },
    ],
  },
];

type Result = {
  eyebrow: string;
  name: string;
  blurb: string;
  href: string;
  cta: string;
  secondary: { name: string; href: string };
};

const RESULTS: Record<Cat, Result> = {
  web: {
    eyebrow: "A new website",
    name: "FastTrack",
    blurb:
      "You're after a website that does its job. FastTrack gets you live in about a week from £495, with the SEO groundwork done properly. Want more room and an editor you can run yourself? Brochure steps up from £795.",
    href: "/services/fasttrack",
    cta: "See FastTrack",
    secondary: { name: "Compare Brochure", href: "/services/brochure" },
  },
  ux: {
    eyebrow: "A second opinion",
    name: "UX Snapshot",
    blurb:
      "Your site exists, but something's getting in the way. A UX Snapshot (from £195) gives you a short, prioritised list of fixes you can action yourself. If you want real answers about your visitors, the UX Deep Dive goes further with proper research.",
    href: "/services/ux-snapshot",
    cta: "See UX Snapshot",
    secondary: { name: "Compare UX Deep Dive", href: "/services/ux-deep-dive" },
  },
  seo: {
    eyebrow: "Getting found",
    name: "SEO Repair",
    blurb:
      "Let's get you showing up. SEO Repair (from £345) finds out why your site isn't ranking and fixes it, with no ongoing tie-in. If you'd rather start with the words your customers actually search for, Keyword Research is a fixed £195.",
    href: "/services/seo-repair",
    cta: "See SEO Repair",
    secondary: { name: "Compare Keyword Research", href: "/services/keyword-research" },
  },
  maint: {
    eyebrow: "Looked after",
    name: "Maintain",
    blurb:
      "You want it handled. Maintain (£55 a month) keeps your site current with an hour of changes each month and a summary of what was done. If you just need monitoring and security, Watch covers that from £25 a month.",
    href: "/services/maintain",
    cta: "See Maintain",
    secondary: { name: "Compare Watch", href: "/services/watch" },
  },
  digital: {
    eyebrow: "Something bigger",
    name: "App & bespoke development",
    blurb:
      "This is bigger than a standard website. I design and build web apps, booking systems, client portals and custom tools, from an idea sketched on paper through to the finished thing. Let's scope it together.",
    href: "/app-development",
    cta: "See app development",
    secondary: { name: "Or start with a Brochure site", href: "/services/brochure" },
  },
};

/** Tie-break order when category scores are level. */
const ORDER: Cat[] = ["web", "seo", "ux", "maint", "digital"];

const EMPTY: Record<Cat, number> = { web: 0, ux: 0, seo: 0, maint: 0, digital: 0 };

export function ServiceFinderQuiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<Cat, number>>({ ...EMPTY });
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const total = QUESTIONS.length;

  function choose(optIndex: number) {
    if (selected !== null) return;
    setSelected(optIndex);
    const opt = QUESTIONS[step].options[optIndex];
    const next = { ...scores };
    for (const key of Object.keys(opt.weights) as Cat[]) {
      next[key] += opt.weights[key] ?? 0;
    }
    window.setTimeout(() => {
      setScores(next);
      setSelected(null);
      if (step + 1 >= total) setDone(true);
      else setStep(step + 1);
    }, 300);
  }

  function restart() {
    setScores({ ...EMPTY });
    setSelected(null);
    setStep(0);
    setDone(false);
  }

  function topCat(): Cat {
    let best: Cat = ORDER[0];
    let bestVal = -1;
    for (const c of ORDER) {
      if (scores[c] > bestVal) {
        bestVal = scores[c];
        best = c;
      }
    }
    return best;
  }

  const progress = done ? 100 : Math.round((step / total) * 100);

  return (
    <div className="quiz-card">
      <div className="jwd-progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="jwd-progress-fill" style={{ width: `${Math.max(progress, 4)}%` }} />
      </div>

      {!done ? (
        <div className="quiz-step" key={step}>
          <div className="quiz-count">
            Question {step + 1} of {total}
          </div>
          <h2 className="quiz-q">{QUESTIONS[step].q}</h2>
          <div className="quiz-opts">
            {QUESTIONS[step].options.map((opt, i) => (
              <button
                type="button"
                key={opt.label}
                className={`quiz-opt${selected === i ? " is-selected" : ""}`}
                onClick={() => choose(i)}
                disabled={selected !== null}
              >
                <span className="quiz-opt-label">{opt.label}</span>
                <span className="quiz-opt-arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="quiz-result" key="result">
          <div className="quiz-result-badge" aria-hidden="true">✓</div>
          <div className="quiz-count">{RESULTS[topCat()].eyebrow}</div>
          <h2 className="quiz-q">
            I&apos;d start you with <span className="quiz-result-name">{RESULTS[topCat()].name}</span>
          </h2>
          <p className="quiz-result-blurb">{RESULTS[topCat()].blurb}</p>
          <div className="quiz-result-actions">
            <Link href={RESULTS[topCat()].href} className="btn-primary">
              {RESULTS[topCat()].cta} →
            </Link>
            <Link href={RESULTS[topCat()].secondary.href} className="quiz-btn-ghost">
              {RESULTS[topCat()].secondary.name}
            </Link>
          </div>
          <p className="quiz-result-foot">
            Not sure it&apos;s right?{" "}
            <a target="_blank" rel="noopener noreferrer" href={SITE.calendly} className="link-6">
              Book a free 30-minute chat
            </a>{" "}
            and I&apos;ll tell you honestly, even if it&apos;s something else.
          </p>
          <button type="button" className="quiz-restart" onClick={restart}>
            ↺ Start again
          </button>
        </div>
      )}
    </div>
  );
}
