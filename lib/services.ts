/* =============================================================================
   Service packages - single source of truth for the per-package service pages
   under /services/<slug>. Mirrors the pricing shown in the homepage Services
   section (components/sections/home/Services.tsx); keep the two in step.
   ============================================================================= */

import type { IconKey } from "@/components/sections/services/ServiceIcon";

export type ServiceFeature = { title: string; desc: string; icon: IconKey };

export type ServicePackage = {
  slug: string;
  category: string;
  /** Short accent line shown under the name in the hero. */
  accent: string;
  name: string;
  /** One-line summary (hero sub + listing). */
  intro: string;
  /** e.g. "From £495", "£195", "Get in touch". */
  price: string;
  /** e.g. "Fixed price", "paid monthly". */
  priceNote?: string;
  popular?: boolean;
  /** For tiered packages: what this builds on. */
  inherits?: { name: string; slug: string };
  features: ServiceFeature[];
  /** Short Q&A shown on the page and emitted as FAQPage structured data. */
  faqs?: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

export const SERVICE_PACKAGES: ServicePackage[] = [
  /* ---------- Web Design ---------- */
  {
    slug: "fasttrack",
    category: "Web Design",
    accent: "live in a week",
    name: "FastTrack",
    intro: "Need a site live in a week? This is the one: a fast, focused launch with the essentials done properly.",
    price: "From £495",
    features: [
      { title: "Up to 5 pages", desc: "Everything a small business needs to get online, laid out clearly.", icon: "pages" },
      { title: "On-page & technical SEO", desc: "Built to be found, with the groundwork Google looks for in place from day one.", icon: "search" },
      { title: "Image optimisation", desc: "Photos resized and converted to modern formats so pages load fast.", icon: "image" },
      { title: "One contact form", desc: "A simple, reliable way for visitors to get in touch, straight to your inbox.", icon: "mail" },
      { title: "Copywriting & content", desc: "You provide the words and images; I build the moment they land.", icon: "pencil" },
    ],
    faqs: [
      {
        q: "How quickly can my FastTrack site go live?",
        a: "About a week, once you've sent me your words and images. Having your content ready is the biggest thing that keeps the build quick.",
      },
      {
        q: "What do I need to provide?",
        a: "The words and the images. I handle the design, build, on-page and technical SEO, image optimisation and a contact form that goes straight to your inbox.",
      },
      {
        q: "Is £495 the final price?",
        a: "It's the starting price for up to five pages. I'll confirm your exact price after a free chat. FastTrack is paid in two halves: one to book your place and one when your site goes live.",
      },
    ],
    metaTitle: "FastTrack Website (from £495) | Jorvik Web Dev",
    metaDescription:
      "Need a website live in a week? FastTrack is a fast, focused launch for small businesses: up to 5 pages, SEO groundwork and a contact form, from £495.",
  },
  {
    slug: "brochure",
    category: "Web Design",
    accent: "working for you",
    name: "Brochure",
    intro: "For small businesses who want the site genuinely working for them: more room, a content system and the integrations you need.",
    price: "From £795",
    popular: true,
    inherits: { name: "FastTrack", slug: "fasttrack" },
    features: [
      { title: "8 pages", desc: "More space to tell your story, show your work and explain your services.", icon: "pages" },
      { title: "Easy content management", desc: "Update your blog, team and services yourself, no code required.", icon: "cms" },
      { title: "Integrations", desc: "Connected to the tools you already use, like MailerLite and HubSpot.", icon: "plug" },
    ],
    faqs: [
      {
        q: "How is Brochure different from FastTrack?",
        a: "Brochure includes everything in FastTrack, plus more pages (8 in total), an easy content management system so you can update the site yourself, and integrations with tools like MailerLite and HubSpot.",
      },
      {
        q: "Can I update the site myself afterwards?",
        a: "Yes. Brochure is built with an easy content management system, so you can update your blog, team and services without touching any code.",
      },
      {
        q: "How much does Brochure cost?",
        a: "From £795 for eight pages. I'll give you an exact figure after a free chat, and the cost can be spread over 2 to 6 months.",
      },
    ],
    metaTitle: "Brochure Website (from £795) | Jorvik Web Dev",
    metaDescription:
      "The Brochure package: an 8-page small business website with an easy content management system and integrations like MailerLite and HubSpot, from £795.",
  },
  /* ---------- User Experience ---------- */
  {
    slug: "ux-snapshot",
    category: "User Experience",
    accent: "a second opinion",
    name: "UX Snapshot",
    intro: "A friendly second opinion on your current site: what's working, what's getting in the way, and the fixes that matter most.",
    price: "From £195",
    features: [
      { title: "Personalised report", desc: "A plain-English review of your site that you can actually action.", icon: "report" },
      { title: "Clear, prioritised fixes", desc: "A short list of changes, in order of what will make the biggest difference.", icon: "list" },
      { title: "Honest advice", desc: "Straight talk about your site, never a sales pitch.", icon: "heart" },
    ],
    faqs: [
      {
        q: "What do I get with a UX Snapshot?",
        a: "A plain-English report on your current site with a short, prioritised list of the fixes that will make the biggest difference, which you can action yourself.",
      },
      {
        q: "Do I need to be a client already?",
        a: "No. A UX Snapshot works on any existing site, whoever built it, including sites built on Wix, Squarespace or by another designer.",
      },
      {
        q: "How much is it?",
        a: "From £195. It's honest advice, never a sales pitch.",
      },
    ],
    metaTitle: "UX Snapshot Website Review (from £195) | Jorvik Web Dev",
    metaDescription:
      "A UX Snapshot is a friendly, plain-English review of your website with clear, prioritised fixes you can action yourself. From £195, no sales pitch.",
  },
  {
    slug: "ux-deep-dive",
    category: "User Experience",
    accent: "real user answers",
    name: "UX Deep Dive",
    intro: "When you need real answers about your users: research, journeys and flows that show you exactly where people get stuck.",
    price: "From £600",
    features: [
      { title: "Competitor & keyword analysis", desc: "See how you compare and what your customers are actually searching for.", icon: "search" },
      { title: "User research & empathy maps", desc: "Understand who your visitors are and what they really need from you.", icon: "users" },
      { title: "User flows & pain-point mapping", desc: "Trace the real journeys through your site and find where people drop off.", icon: "route" },
      { title: "Personalised report", desc: "Everything written up with clear, prioritised next steps.", icon: "report" },
      { title: "Advice only, no upsell", desc: "A proper piece of research, with no pressure to buy anything else.", icon: "heart" },
    ],
    faqs: [
      {
        q: "How is the Deep Dive different from a UX Snapshot?",
        a: "A Snapshot is a quick, prioritised review you action yourself. The Deep Dive is proper research: competitor and keyword analysis, user research and empathy maps, and user-flow and pain-point mapping, written up with clear next steps.",
      },
      {
        q: "Will you try to sell me a redesign afterwards?",
        a: "No. The Deep Dive is advice only, with no upsell. You're free to act on the findings however you like.",
      },
      {
        q: "How much does it cost?",
        a: "From £600, depending on the size of your site and how much research it needs. I'll confirm after a free chat.",
      },
    ],
    metaTitle: "UX Deep Dive: User Research & Journeys (from £600) | Jorvik Web Dev",
    metaDescription:
      "The UX Deep Dive gives you real answers about your users: competitor analysis, user research, journeys and pain-point mapping, written up with next steps. From £600.",
  },
  /* ---------- SEO ---------- */
  {
    slug: "seo-repair",
    category: "SEO",
    accent: "found again",
    name: "SEO Repair",
    intro: "Find out why your site isn't ranking, then fix it. Honest, practical SEO work with no jargon and no ongoing tie-in.",
    price: "From £345",
    features: [
      { title: "On & off-page SEO repaired", desc: "The technical and content issues holding your site back, sorted.", icon: "gear" },
      { title: "Semantic headings & schema", desc: "Structured, well-marked-up pages that search engines understand.", icon: "code" },
      { title: "Meta titles & descriptions", desc: "Tidied up so your pages read well in search results.", icon: "tag" },
      { title: "Report with next steps", desc: "A clear summary of what was done and what to do next.", icon: "report" },
      { title: "No selling, just fixes", desc: "Practical repairs, not a monthly retainer you don't need.", icon: "heart" },
    ],
    faqs: [
      {
        q: "What does SEO Repair actually fix?",
        a: "The on-page and off-page issues holding your site back: semantic headings and schema, meta titles and descriptions, and the technical problems stopping Google from understanding your pages. You get a report of what was done and what to do next.",
      },
      {
        q: "Is there an ongoing contract?",
        a: "No. SEO Repair is a one-off piece of work, not a monthly retainer you don't need.",
      },
      {
        q: "How much is it?",
        a: "From £345, depending on the state of your site. I'll confirm the price after a look and a free chat.",
      },
    ],
    metaTitle: "SEO Repair for Small Business Websites (from £345) | Jorvik Web Dev",
    metaDescription:
      "SEO Repair finds out why your website isn't ranking and fixes it: on and off-page SEO, schema, meta tags and a clear report. From £345, no jargon.",
  },
  {
    slug: "keyword-research",
    category: "SEO",
    accent: "the right words",
    name: "Keyword Research",
    intro: "Target exactly the people you want to reach, with a ready-to-use list of the words and phrases your customers actually search for.",
    price: "£195",
    priceNote: "Fixed price",
    features: [
      { title: "Keyword & long-tail list", desc: "The search terms your customers really use, including longer phrases.", icon: "search" },
      { title: "Competitor analysis", desc: "See which terms your competitors rank for, and where the gaps are.", icon: "chart" },
      { title: "Ready-to-use report", desc: "A personalised list you can put straight to work in your content.", icon: "report" },
    ],
    faqs: [
      {
        q: "What do I get?",
        a: "A ready-to-use list of the keywords and long-tail phrases your customers actually search for, plus a look at the terms your competitors already rank for.",
      },
      {
        q: "Is the price really fixed?",
        a: "Yes. Keyword Research is £195, fixed, however big the list turns out to be.",
      },
      {
        q: "Do I need a website already?",
        a: "No. The research is just as useful if you're planning content or a new site, so you can build around the right terms from the start.",
      },
    ],
    metaTitle: "Keyword Research for Small Businesses (£195) | Jorvik Web Dev",
    metaDescription:
      "Fixed-price keyword research for small businesses: a ready-to-use list of the keywords and long-tail phrases your customers search for, plus competitor analysis. £195.",
  },
  /* ---------- Maintenance ---------- */
  {
    slug: "watch",
    category: "Maintenance",
    accent: "peace of mind",
    name: "Watch",
    intro: "Keep your site safe and monitored without lifting a finger. No active changes, but priority access to me when you need it.",
    price: "£25",
    priceNote: "paid monthly",
    features: [
      { title: "Uptime monitoring", desc: "I keep an eye on your site so you know it's up and working.", icon: "chart" },
      { title: "Peace of mind check-ins", desc: "Regular checks so small issues get caught before they become big ones.", icon: "shield" },
      { title: "3 day response time", desc: "Need something? You've got a direct line, with a 3-day turnaround.", icon: "clock" },
      { title: "Security monitoring & updates", desc: "Your site kept patched, secure and up to date behind the scenes.", icon: "shield" },
    ],
    faqs: [
      {
        q: "What does the Watch care plan include?",
        a: "Uptime and security monitoring, behind-the-scenes updates, regular check-ins, and priority access to me with a 3-day response time.",
      },
      {
        q: "Does Watch include changes to my site?",
        a: "No. Watch keeps your site safe, monitored and up to date, but it doesn't include content changes. If you want updates handled for you, Maintain adds an hour of changes a month.",
      },
      {
        q: "How much is it?",
        a: "£25 a month, with no long tie-in.",
      },
    ],
    metaTitle: "Watch Website Care Plan (£25/mo) | Jorvik Web Dev",
    metaDescription:
      "The Watch care plan keeps your website monitored, secure and up to date, with priority access to Jorvik Web Dev. £25 a month.",
  },
  {
    slug: "maintain",
    category: "Maintenance",
    accent: "kept up to date",
    name: "Maintain",
    intro: "Small monthly updates, done for you: events, bookings, product changes and the little tweaks that keep a site current.",
    price: "£55",
    priceNote: "paid monthly",
    popular: true,
    inherits: { name: "Watch", slug: "watch" },
    features: [
      { title: "1 hour of updates a month", desc: "Content tweaks and small changes handled for you, every month.", icon: "refresh" },
      { title: "Monthly summary", desc: "A short note each month of exactly what was done.", icon: "report" },
    ],
    faqs: [
      {
        q: "What's the difference between Watch and Maintain?",
        a: "Maintain includes everything in Watch, plus an hour of website updates each month and a short summary of exactly what was done. It's for sites that need regular small changes handled for you.",
      },
      {
        q: "What can the monthly hour be used for?",
        a: "Content tweaks and small changes: events, bookings, product updates, new photos, that sort of thing.",
      },
      {
        q: "How much is it?",
        a: "£55 a month.",
      },
    ],
    metaTitle: "Maintain Website Care Plan (£55/mo) | Jorvik Web Dev",
    metaDescription:
      "The Maintain care plan includes everything in Watch plus an hour of website updates a month and a monthly summary. £55 a month, done for you.",
  },
  {
    slug: "grow",
    category: "Maintenance",
    accent: "always improving",
    name: "Grow",
    intro: "Continuous, substantial updates and monitoring for a site that keeps moving forward, with strategy built in.",
    price: "£95",
    priceNote: "paid monthly",
    inherits: { name: "Maintain", slug: "maintain" },
    features: [
      { title: "3 hours of updates", desc: "Plenty of time each month for real, substantial changes.", icon: "refresh" },
      { title: "Priority response time", desc: "Your requests jump to the front of the queue.", icon: "bolt" },
      { title: "Monthly performance report", desc: "See how your site is doing, in plain English.", icon: "chart" },
      { title: "Quarterly strategy chat", desc: "A regular catch-up to plan what's next for your site.", icon: "chat" },
    ],
    faqs: [
      {
        q: "What does Grow add over Maintain?",
        a: "Grow includes everything in Maintain, plus three hours of updates a month, priority response, a monthly performance report in plain English, and a quarterly strategy chat to plan what's next.",
      },
      {
        q: "Who is Grow for?",
        a: "Businesses that want their website to keep moving forward, with substantial changes each month and someone keeping an eye on how it's performing.",
      },
      {
        q: "How much is it?",
        a: "£95 a month.",
      },
    ],
    metaTitle: "Grow Website Care Plan (£95/mo) | Jorvik Web Dev",
    metaDescription:
      "The Grow care plan includes everything in Maintain plus three hours of updates, priority response, a monthly performance report and a quarterly strategy chat. £95 a month.",
  },
];

/** Hand-picked related packages per slug, for cross-linking the service pages. */
export const RELATED_SERVICES: Record<string, string[]> = {
  fasttrack: ["brochure", "seo-repair", "watch"],
  brochure: ["fasttrack", "ux-deep-dive", "grow"],
  "ux-snapshot": ["ux-deep-dive", "seo-repair", "fasttrack"],
  "ux-deep-dive": ["ux-snapshot", "keyword-research", "brochure"],
  "seo-repair": ["keyword-research", "ux-snapshot", "brochure"],
  "keyword-research": ["seo-repair", "ux-deep-dive", "brochure"],
  watch: ["maintain", "grow", "fasttrack"],
  maintain: ["watch", "grow", "brochure"],
  grow: ["maintain", "watch", "seo-repair"],
};

/** A short, unique "who it's for" paragraph per package, shown on each service page. */
export const SERVICE_DETAILS: Record<string, string> = {
  fasttrack:
    "FastTrack is for small businesses that need to be online quickly without cutting corners. Once you've got your words and images ready, I can have a clean, up-to-five-page site live in about a week, built on solid foundations so it can grow with you later.",
  brochure:
    "Brochure is my most popular package, for businesses that want a site that genuinely works for them. You get more room to tell your story, an easy content system so you can make updates yourself, and the integrations that connect your site to the tools you already use.",
  "ux-snapshot":
    "A UX Snapshot is for anyone who suspects their website could do better but isn't sure where to start. I review your current site and give you a short, prioritised list of the changes that will make the biggest difference, in plain English you can act on yourself.",
  "ux-deep-dive":
    "The UX Deep Dive is for businesses that want real answers rather than guesses. I research your actual users, map their journeys, and show you exactly where people get stuck, so your next design decisions are based on evidence, not opinion.",
  "seo-repair":
    "SEO Repair is for sites that aren't showing up on Google when they should be. I find the technical and content issues holding you back, fix them, and hand you a clear report of what was done and what to do next, with no ongoing contract you don't need.",
  "keyword-research":
    "Keyword Research is for when you want to create content but aren't sure what your customers actually search for. You get a ready-to-use list of the words and phrases worth targeting, plus a look at the terms your competitors already rank for.",
  watch:
    "Watch is for business owners who want peace of mind without a big monthly commitment. I keep your site monitored, secure and up to date behind the scenes, and you get priority access to me whenever you need something sorted.",
  maintain:
    "Maintain is for sites that need regular small updates, from events and bookings to product changes, handled for you. It includes everything in Watch, plus an hour of updates each month and a short summary of exactly what was done.",
  grow:
    "Grow is for businesses that want their website to keep moving forward. It includes everything in Maintain, plus more hours each month, priority turnaround, a monthly performance report, and a regular strategy chat to plan what's next.",
};

export function getPackage(slug: string): ServicePackage | undefined {
  return SERVICE_PACKAGES.find((p) => p.slug === slug);
}
