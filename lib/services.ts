/* =============================================================================
   Service packages - single source of truth for the per-package service pages
   under /services/<slug>. Mirrors the pricing shown in the homepage Services
   section (components/sections/home/Services.tsx); keep the two in step.
   Copy is approved by Hannah (see jwd-service-pages.md); use it as written.
   ============================================================================= */

import type { IconKey } from "@/components/sections/services/ServiceIcon";

export type ServiceFeature = { title: string; desc: string; icon: IconKey };
export type ServiceBullet = { label?: string; text: string };
/** An optional, page-specific section rendered either side of "What's included". */
export type ServiceSection = {
  heading: string;
  body?: string;
  bullets?: ServiceBullet[];
  note?: string;
  placement?: "before" | "after";
};
export type ServiceStep = { title: string; desc: string };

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
  /** "Is this for you?" bullet list (optional). */
  forYou?: string[];
  /** Trailing note under the "Is this for you?" list (optional). */
  forYouNote?: string;
  features: ServiceFeature[];
  /** Extra page-specific sections, placed before/after "What's included". */
  extras?: ServiceSection[];
  /** "How it works" numbered steps (optional). */
  howItWorks?: ServiceStep[];
  /** Slug of the partner service for the "Better together" £245 bundle. */
  bundlePartner?: string;
  /** Short Q&A shown on the page and emitted as FAQPage structured data. */
  faqs?: { q: string; a: string }[];
  /** Closing call-to-action heading and sub-text (optional). */
  closingHeading?: string;
  closingText?: string;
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
    intro: "A fast, focused website for small businesses that need to get online without cutting corners.",
    price: "From £495",
    forYou: [
      "You're a new business, sole trader or side project that needs a professional home online",
      "You know what you want to say and can supply your words and images",
      "You need the essentials done well, without lots of extra features",
      "You have a launch or event coming up",
    ],
    forYouNote: "If you need more pages, a blog you can update or links to other tools, have a look at Brochure.",
    features: [
      { title: "Up to 5 pages", desc: "For example, home, about, services, a gallery and contact. We'll choose the ones your customers need.", icon: "pages" },
      { title: "On-page and technical SEO", desc: "Page titles, headings, descriptions and structure are all set up from day one.", icon: "search" },
      { title: "Image optimisation", desc: "I resize and convert your photos so they look sharp and load quickly.", icon: "image" },
      { title: "One contact form", desc: "Enquiries go straight to your inbox.", icon: "mail" },
    ],
    extras: [
      {
        heading: "What you'll need to bring",
        placement: "after",
        bullets: [
          { text: "Your words for each page" },
          { text: "Your photos and logo" },
          { text: "One person who can answer questions and give feedback quickly" },
        ],
        note: "Copywriting isn't included in FastTrack. If the writing part makes you want to hide, mention it when we chat and we'll talk about your options.",
      },
    ],
    howItWorks: [
      { title: "Free chat", desc: "We talk about your business and check FastTrack is the right fit." },
      { title: "Content", desc: "You send me your words and images. I'll tell you exactly what's needed for each page." },
      { title: "Design and build", desc: "I put your site together and you give me your feedback." },
      { title: "Launch", desc: "Your site goes live, and you get training so you know how it works." },
    ],
    faqs: [
      {
        q: "How quickly can it go live?",
        a: "About a week from when I have all of your content. Having everything ready is the biggest thing you can do to speed it up.",
      },
      {
        q: "What if my content isn't ready?",
        a: "That's fine, and very common. The build starts when your content is complete, so there's no rush and no clock ticking.",
      },
      {
        q: "Is £495 the final price?",
        a: "It's the starting price for up to five pages. I'll confirm the exact price after our chat, before any work begins.",
      },
      {
        q: "Can I spread the cost?",
        a: "FastTrack is paid in two halves: one to book your place and one when your site goes live, rather than all up front.",
      },
      {
        q: "Can I add to it later?",
        a: "Yes. You can add pages and features as you grow.",
      },
      {
        q: "Who looks after it once it's live?",
        a: "You can look after it yourself, or choose a care plan from £25 a month.",
      },
    ],
    closingHeading: "Ready to get online?",
    closingText: "FastTrack starts from £495. Book a free chat and let's see if it's right for you.",
    metaTitle: "FastTrack Website for Small Businesses | Jorvik Web Dev",
    metaDescription:
      "Get your small business online in about a week once your content is ready. Up to 5 pages with SEO built in, from £495.",
  },
  {
    slug: "brochure",
    category: "Web Design",
    accent: "working for you",
    name: "Brochure",
    intro: "A website that works as hard as you do, with room to tell your story and the freedom to update it yourself.",
    price: "From £795",
    popular: true,
    inherits: { name: "FastTrack", slug: "fasttrack" },
    forYou: [
      "You offer several services and each one deserves its own page",
      "You want to publish news, blog posts, projects or team updates yourself",
      "Your current site is dated, awkward to edit or no longer sounds like you",
      "You want enquiries or sign-ups to go straight into your other tools",
    ],
    features: [
      { title: "8 pages", desc: "You have room to explain your services properly, show your work and introduce the people behind the business.", icon: "pages" },
      { title: "Easy content management", desc: "Update your blog, team and services without touching any code.", icon: "cms" },
      { title: "Integrations", desc: "I can connect your site to tools such as MailerLite and HubSpot, so you're not copying details from one place to another.", icon: "plug" },
      { title: "Training", desc: "You get video tutorials and a PDF guide, so you're never stuck wondering how to change a photo.", icon: "report" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "We talk about your business, your customers and what the site needs to do." },
      { title: "Plan and design", desc: "I map out your pages and design, and explain the thinking behind each decision." },
      { title: "Build and polish", desc: "I build your site, add your content and connect your tools." },
      { title: "Launch and learn", desc: "Your site goes live and you get your training." },
    ],
    faqs: [
      {
        q: "How long does it take?",
        a: "Usually 2 to 4 weeks. Having your words and images ready makes the biggest difference.",
      },
      {
        q: "Should I choose FastTrack or Brochure?",
        a: "Choose FastTrack if five pages is plenty and you rarely need to change them. Choose Brochure if you need more space, want to publish your own updates or need to connect other tools.",
      },
      {
        q: "Can I really update it myself?",
        a: "Yes. If you can fill in a form, you can update your site. Your training covers the parts you'll use.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We'll look at what's worth keeping and what needs to change.",
      },
      {
        q: "Is £795 the final price?",
        a: "It's the starting price. I'll confirm the exact price after our chat, before any work begins, and you can spread the cost over 2 to 6 months.",
      },
      {
        q: "Do I need a care plan afterwards?",
        a: "No, it's optional. Some clients look after their own site, and others prefer me to do it.",
      },
    ],
    closingHeading: "Ready for a website that pulls its weight?",
    closingText: "Brochure starts from £795. Book a free chat and tell me what you need it to do.",
    metaTitle: "Brochure Websites for Small Businesses | Jorvik Web Dev",
    metaDescription:
      "An 8-page website you can update yourself, with SEO built in and links to the tools you already use. From £795.",
  },
  /* ---------- User Experience ---------- */
  {
    slug: "ux-snapshot",
    category: "User Experience",
    accent: "a second opinion",
    name: "UX Snapshot",
    intro: "A friendly, expert review of your website. Find out what's working, what's getting in the way and what to fix first.",
    price: "From £195",
    forYou: [
      "People visit your site but don't get in touch, book or buy",
      "You suspect something's off but can't put your finger on it",
      "You're thinking about a redesign and want to know if you really need one",
      "You want an honest opinion from someone who isn't a friend or relative",
    ],
    features: [
      { title: "Personalised report", desc: "It's written about your site and your customers, in plain English.", icon: "report" },
      { title: "Clear, prioritised fixes", desc: "You get a short list in order of likely impact, so you know where to start.", icon: "list" },
      { title: "Honest advice", desc: "If your site is doing its job, I'll say so.", icon: "heart" },
    ],
    extras: [
      {
        heading: "What I look at",
        placement: "before",
        bullets: [
          { label: "First impressions", text: "Is it clear what you do, who it's for and what to do next?" },
          { label: "Finding things", text: "Can people get to the right page without having to think about it?" },
          { label: "Mobile", text: "Is it comfortable to use on a phone?" },
          { label: "Getting in touch", text: "Are your buttons and forms easy to find and quick to complete?" },
          { label: "Accessibility", text: "Are there obvious barriers, such as text that's hard to read or buttons that are too small?" },
        ],
      },
    ],
    howItWorks: [
      { title: "Free chat", desc: "Tell me what your site is for and what you wish it did better." },
      { title: "The review", desc: "I go through your site on desktop and mobile." },
      { title: "Your report", desc: "You get your findings and fixes, ready to act on." },
    ],
    faqs: [
      {
        q: "What do I get?",
        a: "A plain-English report with a prioritised list of fixes. The changes themselves aren't included, but the report is written so you or your web person can make them.",
      },
      {
        q: "Do I need to be an existing client?",
        a: "No. I can review any website, including Wix, Squarespace and sites built by someone else.",
      },
      {
        q: "How is it different from a UX Deep Dive?",
        a: "The Snapshot is my expert review of your site. The Deep Dive adds research into your users and competitors. If you're not sure, start here.",
      },
      {
        q: "How long does it take?",
        a: "Usually three to five working days from when we agree to go ahead.",
      },
      {
        q: "Will you try to sell me a new website?",
        a: "No. Often a handful of small changes is all a site needs.",
      },
    ],
    closingHeading: "Fancy a second opinion?",
    closingText: "UX Snapshots start from £195. Book a free chat and tell me what's bugging you about your site.",
    metaTitle: "UX Review for Small Business Websites | Jorvik Web Dev",
    metaDescription:
      "Visitors but no enquiries? Get a friendly expert review of your website, with clear fixes in order of importance. From £195.",
  },
  {
    slug: "ux-deep-dive",
    category: "User Experience",
    accent: "real user answers",
    name: "UX Deep Dive",
    intro: "Research, journeys and flows that show you what your customers need and where they're getting stuck.",
    price: "From £600",
    forYou: [
      "You're about to invest in a new website, shop or app and want to get it right",
      "You've made changes before and they didn't help",
      "You have different types of customers who need different things",
      "You need evidence to get a team, partner or funder on board",
    ],
    features: [
      { title: "Competitor and keyword analysis", desc: "You see how you compare, what customers search for and where there's a gap you could fill.", icon: "search" },
      { title: "User research and empathy maps", desc: "We build a clear picture of who your visitors are, what they need and what worries them before they buy.", icon: "users" },
      { title: "User flows and pain-point mapping", desc: "I trace the routes people take through your site and mark the places they hesitate or give up.", icon: "route" },
      { title: "Personalised report", desc: "Everything is brought together in plain English, with recommendations in priority order.", icon: "report" },
      { title: "Advice only, no upsell", desc: "The report is yours. Use it with me, your own developer or anyone else.", icon: "heart" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "We talk about your goals and the questions you need answered." },
      { title: "Plan", desc: "I suggest the right research for your business and budget, and confirm the price." },
      { title: "Research", desc: "I look into your customers, your competitors and your current site." },
      { title: "Findings", desc: "You get your report with clear next steps." },
    ],
    faqs: [
      {
        q: "How is it different from a UX Snapshot?",
        a: "A Snapshot is my expert review of your current site. A Deep Dive looks beyond the site at your customers and competitors, so it suits bigger decisions.",
      },
      {
        q: "Do I need an existing website?",
        a: "No. It's very useful before a new build, because changing a plan is much cheaper than changing a finished site.",
      },
      {
        q: "What will you need from me?",
        a: "Some time to talk about your business and any information you already have, such as common customer questions, reviews or website statistics.",
      },
      {
        q: "How long does it take?",
        a: "Usually about two weeks, depending on how much research you need.",
      },
      {
        q: "How much does it cost?",
        a: "It starts from £600. The final price depends on the size of your site and the research involved, and I'll confirm it before we start.",
      },
      {
        q: "Will you push a redesign afterwards?",
        a: "No. You decide what to do with the findings.",
      },
    ],
    closingHeading: "Got a big decision to make?",
    closingText: "UX Deep Dives start from £600. Book a free chat and we'll work out whether you need one, or whether a Snapshot would do the job.",
    metaTitle: "UX Research & User Journeys for Small Business | Jorvik Web Dev",
    metaDescription:
      "Stop guessing what your customers want. User research, journey mapping and competitor analysis with clear next steps. From £600.",
  },
  /* ---------- SEO ---------- */
  {
    slug: "search-console",
    category: "SEO",
    accent: "see what Google sees",
    name: "Search Console Optimisation",
    intro: "Google has a free tool that shows how your website appears in search. I'll set it up, sort out the warnings and show you what it's telling you.",
    price: "From £145",
    bundlePartner: "google-business-profile",
    forYou: [
      "You've never set up Search Console, or you're not sure whether anyone has",
      "You get emails from Google about your site and don't know what they mean",
      "You've launched or redesigned a site and want to check Google has caught up",
      "Some of your pages don't seem to appear on Google at all",
    ],
    features: [
      { title: "Setup and verification", desc: "I add your site to Search Console and prove to Google that it's yours. The account stays in your name.", icon: "gear" },
      { title: "Sitemap check", desc: "I make sure Google has an up-to-date list of your pages, and submit it if it's missing.", icon: "list" },
      { title: "Page indexing review", desc: "I check which pages Google has indexed, which it hasn't and why.", icon: "search" },
      { title: "Straightforward fixes", desc: "I fix simple things that stop pages being found, such as a page accidentally hidden from search or missing from your sitemap.", icon: "bolt" },
      { title: "Search terms review", desc: "If your site already has search data, I look at what people type to find you and which pages are close to doing better.", icon: "chart" },
      { title: "Plain-English report", desc: "You get a summary of what I found, what I fixed and what to do next.", icon: "report" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "Tell me about your business and what you'd like to be found for." },
      { title: "Access", desc: "I tell you exactly what I need and walk you through sharing it safely. You never send me your Google password." },
      { title: "Check and fix", desc: "I set everything up, work through the reports and sort out the simple problems." },
      { title: "Handover", desc: "You get your report and a list of next steps in order of importance." },
    ],
    faqs: [
      {
        q: "What is Google Search Console?",
        a: "It's a free tool from Google that shows how your site performs in search: which pages are indexed, what people searched for and any problems Google has found.",
      },
      {
        q: "How is it different from Google Analytics?",
        a: "Search Console shows what happens on Google before someone reaches your site. Analytics shows what they do once they arrive. They work well together, but you don't need Analytics for this service.",
      },
      {
        q: "How is this different from SEO Repair?",
        a: "This service gets you set up, checks Google can find your pages and shows you where you stand. SEO Repair goes further and fixes the pages themselves, including headings, schema, titles and descriptions. If I think you need SEO Repair, I'll show you why and you can decide.",
      },
      {
        q: "Will this get me to the top of Google?",
        a: "Nobody can honestly promise that. Google decides what it indexes and where it appears. What I can do is remove the obstacles I find and help you make decisions based on real information.",
      },
      {
        q: "My site is brand new. Is it too early?",
        a: "No, it's a good time to set it up. There won't be much search data yet, so the focus will be on making sure Google can find your pages.",
      },
      {
        q: "How much does it cost?",
        a: "It starts from £145. If I find a bigger problem, I'll explain it and quote for it separately. Nothing gets added to your bill without you agreeing to it.",
      },
      {
        q: "How long does it take?",
        a: "Usually about a day once I have access. Google can take longer to process changes, and that part is out of my hands.",
      },
    ],
    closingHeading: "Want to know what Google sees?",
    closingText: "Search Console Optimisation starts from £145. Book a free chat and we'll work out whether this is the right place to start.",
    metaTitle: "Google Search Console Setup & Optimisation | Jorvik Web Dev",
    metaDescription:
      "Find out how Google sees your website. Search Console setup, indexing checks, simple fixes and a plain-English report. From £145.",
  },
  {
    slug: "google-business-profile",
    category: "SEO",
    accent: "be found locally",
    name: "Google Business Profile Optimisation",
    intro: "Your Google profile is often the first thing a local customer sees. I'll make sure it's accurate, complete and gives them a reason to choose you.",
    price: "From £145",
    bundlePartner: "search-console",
    forYou: [
      "You serve customers face to face, at your premises or theirs",
      "You have a profile but haven't looked at it for a while",
      "Your competitors show up on Google Maps and you'd like to give yourself a better chance",
      "You're not sure what to put in it, or whether what's there is right",
    ],
    features: [
      { title: "Profile check", desc: "I go through your name, address or service area, phone number, website link and opening hours, and correct anything that's wrong.", icon: "gear" },
      { title: "Categories and services", desc: "I choose the categories that fit your business best and add the services you offer.", icon: "list" },
      { title: "Business description", desc: "I write a clear description that sounds like you and tells people what you do.", icon: "pencil" },
      { title: "Photos", desc: "I choose and add the best of the photos you send me, and suggest any that are missing.", icon: "image" },
      { title: "Review link", desc: "You get a link to send to happy customers, plus a simple message asking for a review.", icon: "chat" },
      { title: "Handover", desc: "I show you what I changed and how to keep your profile up to date.", icon: "report" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "Tell me what you do, who you serve and which areas you cover." },
      { title: "Access", desc: "You add me to your profile as a manager. You stay the owner and never share your password." },
      { title: "Tidy up", desc: "I make the improvements and check the details with you." },
      { title: "Handover", desc: "You get a summary and a short list of things to do each month." },
    ],
    faqs: [
      {
        q: "What if I don't have a profile yet?",
        a: "I can help you set one up. New profiles start from £195 because there's more to do, including helping you through Google's verification.",
      },
      {
        q: "I've lost access to my profile. Can you help?",
        a: "Yes, I can help you request access or sort out a verification problem. This starts from £195. Google makes the final decision, so I can't promise an outcome or a date.",
      },
      {
        q: "Can any business have one?",
        a: "Not quite. Google's rules say you need to meet customers in person during your stated hours. A business that only operates online usually isn't eligible. If you're not sure, ask me before you pay for anything.",
      },
      {
        q: "I work from home. Will my address be public?",
        a: "It doesn't have to be. If you travel to your customers and don't see them at home, your address can be hidden and your service area shown instead.",
      },
      {
        q: "Will this get me to the top of Google Maps?",
        a: "Nobody can promise that. Google looks at things like how relevant you are to the search, how close you are and how well known your business is. A complete and accurate profile gives you a better chance, and helps people choose you when they do find you.",
      },
      {
        q: "Can you get me more reviews?",
        a: "I'll give you an easy way to ask for them. I won't write, buy or offer rewards for reviews. It's against Google's rules, and it isn't fair on your customers.",
      },
      {
        q: "Do I need a website?",
        a: "No. A profile works on its own, although a good website gives people somewhere to find out more.",
      },
      {
        q: "How long does it take?",
        a: "Usually about a day once I have access and your photos. Google may review some changes before they appear.",
      },
    ],
    closingHeading: "Ready to look your best on Google?",
    closingText: "Google Business Profile Optimisation starts from £145. Book a free chat and I'll have a look at your profile with you.",
    metaTitle: "Google Business Profile Optimisation | Jorvik Web Dev",
    metaDescription:
      "Help local customers find and choose you on Google and Maps. Your Business Profile checked, completed and tidied up, from £145.",
  },
  {
    slug: "seo-repair",
    category: "SEO",
    accent: "found again",
    name: "SEO Repair",
    intro: "Find out why your site isn't showing up on Google, then get it fixed. One job, one price and no monthly tie-in.",
    price: "From £345",
    forYou: [
      "Your site has been live for a while but hardly brings in any enquiries from Google",
      "You built it yourself and weren't sure what to do about SEO",
      "You've been quoted for a monthly SEO contract and want the basics put right first",
      "Your site was redesigned and your visitors dropped off",
    ],
    features: [
      { title: "On-page and off-page fixes", desc: "I work through the issues on your pages, such as unclear content structure, missing image descriptions and broken links, and look at how your site is represented elsewhere online.", icon: "gear" },
      { title: "Clear headings", desc: "I put your headings in a sensible order, which helps Google and people using screen readers.", icon: "list" },
      { title: "Schema markup", desc: "This is a layer of code that spells out the facts for search engines, such as who you are, what you do and where you're based.", icon: "code" },
      { title: "Page titles and descriptions", desc: "This is the text people often see on Google before they click. I rewrite it so it's clear, specific and sounds like you.", icon: "tag" },
      { title: "Report with next steps", desc: "You get a plain-English record of what I found, what I fixed and what you could do next.", icon: "report" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "Send me your web address and tell me what you want to be found for." },
      { title: "A proper look", desc: "I review your site and confirm the price before any work starts." },
      { title: "The repair", desc: "I make the fixes, checking your site still looks and works as it should." },
      { title: "Your report", desc: "You get the summary and can ask me about anything that isn't clear." },
    ],
    faqs: [
      {
        q: "What does it actually fix?",
        a: "Problems with your headings, page titles, descriptions, schema and links, plus technical issues that make your pages harder for Google to understand. You'll get a list of everything I changed.",
      },
      {
        q: "How quickly will I see a difference?",
        a: "The work itself usually takes about a week. After that, Google needs to revisit your pages, which can take anywhere from days to months. Be wary of anyone who promises you a position by a certain date.",
      },
      {
        q: "Is there an ongoing contract?",
        a: "No. It's a one-off job. If you'd like someone to keep an eye on things afterwards, there are care plans, but they're entirely optional.",
      },
      {
        q: "What do you need from me?",
        a: "Access to your website, and a quick chat about your customers and the services that matter most to you.",
      },
      {
        q: "What affects the price?",
        a: "Mostly the size of your site and the state it's in. It starts at £345 and you'll know the exact price before I begin.",
      },
    ],
    closingHeading: "Ready to be easier to find?",
    closingText: "SEO Repair starts from £345. Book a free chat and I'll tell you honestly whether your site needs it.",
    metaTitle: "SEO Repair for Small Business Websites | Jorvik Web Dev",
    metaDescription:
      "Website not showing up on Google? I find out what's holding it back, fix it and explain it in plain English. One-off job, from £345.",
  },
  {
    slug: "keyword-research",
    category: "SEO",
    accent: "the right words",
    name: "Keyword Research",
    intro: "Find out what your customers really type into Google, and get a list you can start using straight away.",
    price: "£195",
    priceNote: "Fixed price",
    forYou: [
      "You want to write blog posts or social content but run out of ideas",
      "You're planning a new website and want the right pages from the start",
      "Competitors keep appearing above you and you'd like to know what for",
      "You'd like to do your own SEO, with a good starting point",
    ],
    features: [
      { title: "Keyword and long-tail list", desc: "You get the main terms for your business, plus the longer and more specific phrases people use when they know what they want.", icon: "search" },
      { title: "Competitor analysis", desc: "See which terms your competitors rank for and where there's room for you.", icon: "chart" },
      { title: "Ready-to-use report", desc: "The list is personalised to your business, so you can put it straight to work in your pages, blogs and social posts.", icon: "report" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "Tell me what you sell, who buys it and which areas you cover." },
      { title: "Research", desc: "I look at real search terms and the competitors you're up against." },
      { title: "Your list", desc: "You get your report, ready to use." },
    ],
    faqs: [
      {
        q: "What is a long-tail keyword?",
        a: "It's a longer, more specific search. \u201CFlorist\u201D is broad. \u201CSame day flower delivery York\u201D is long-tail. Fewer people search for it, but they usually know exactly what they want.",
      },
      {
        q: "How do I use the list?",
        a: "Pick one main phrase for each page or blog post and use it naturally in the title, heading and text. Write for people first. There's no need to repeat it over and over.",
      },
      {
        q: "Is the price really fixed?",
        a: "Yes. It's £195, however long the list gets.",
      },
      {
        q: "Do I need a website already?",
        a: "No. It's one of the best things to do before you build one.",
      },
      {
        q: "Is writing the content included?",
        a: "No. You get the research to write from.",
      },
      {
        q: "How long does it take?",
        a: "Usually three to five working days.",
      },
    ],
    closingHeading: "Ready to speak your customers' language?",
    closingText: "Keyword Research is a fixed £195. Book a free chat and tell me about your business.",
    metaTitle: "Keyword Research for Small Businesses, £195 | Jorvik Web Dev",
    metaDescription:
      "Find out what your customers type into Google. Get a ready-to-use keyword list and competitor analysis for a fixed £195.",
  },
  /* ---------- Maintenance ---------- */
  {
    slug: "watch",
    category: "Maintenance",
    accent: "peace of mind",
    name: "Watch",
    intro: "Someone keeping an eye on your website, so you don't have to.",
    price: "£25",
    priceNote: "paid monthly",
    forYou: [
      "Your website rarely changes, but your business depends on it being there",
      "You'd rather not think about updates and security",
      "You want a real person to contact if something goes wrong",
    ],
    features: [
      { title: "Uptime monitoring", desc: "If your site goes down, I find out and look into it.", icon: "chart" },
      { title: "Security monitoring and updates", desc: "I keep your site patched and watch for problems.", icon: "shield" },
      { title: "Peace of mind check-ins", desc: "I check your site regularly to catch small issues before they grow.", icon: "refresh" },
      { title: "3-day response time", desc: "You have a direct line to me and a reply within three days.", icon: "clock" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "Tell me about your site and how it's set up." },
      { title: "Health check", desc: "I look it over and set up the monitoring." },
      { title: "Carry on as normal", desc: "I keep watch in the background and get in touch if there's something you need to know." },
    ],
    faqs: [
      {
        q: "Does Watch include changes to my site?",
        a: "No, it covers monitoring, security and updates behind the scenes. If you need regular content changes, Maintain includes an hour each month.",
      },
      {
        q: "Can you look after a site you didn't build?",
        a: "Yes, as long as I can get the access I need. If you've worked with another developer before, I'll need the access they hold, and they'll need to give it up.",
      },
      {
        q: "Is there a long contract?",
        a: "No, there's no long tie-in.",
      },
      {
        q: "How does payment work?",
        a: "It's £25 a month. You can choose to pay monthly or quarterly, whichever suits you.",
      },
      {
        q: "Can I change plan later?",
        a: "Yes. You can move up to Maintain or Grow when you need more.",
      },
    ],
    closingHeading: "One less thing to worry about",
    closingText: "Watch is £25 a month. Book a free chat and I'll answer any questions.",
    metaTitle: "Website Monitoring & Security, £25 a Month | Jorvik Web Dev",
    metaDescription:
      "Know someone's keeping an eye on your website. Uptime and security monitoring, updates and regular check-ins for £25 a month.",
  },
  {
    slug: "maintain",
    category: "Maintenance",
    accent: "kept up to date",
    name: "Maintain",
    intro: "Keep your website up to date without adding it to your own to-do list.",
    price: "£55",
    priceNote: "paid monthly",
    inherits: { name: "Watch", slug: "watch" },
    forYou: [
      "You have events, prices, products or photos that change regularly",
      "You could update the site yourself, but never have time",
      "You want your website to show customers you're open, active and paying attention",
    ],
    features: [
      { title: "1 hour of updates a month", desc: "Use it for text changes, new photos, events, product details and other small tweaks.", icon: "clock" },
      { title: "Monthly summary", desc: "You get a short note of what I've done, so you always know what you're paying for.", icon: "report" },
    ],
    extras: [
      {
        heading: "What fits into an hour?",
        placement: "after",
        body: "It depends on the job, but a typical month might be adding two events, swapping some photos and updating your opening hours. If something will take longer, I'll tell you before I start.",
      },
    ],
    howItWorks: [
      { title: "Free chat", desc: "We talk about your site and what usually needs changing." },
      { title: "Send your updates", desc: "Tell me what you need in plain English." },
      { title: "I make the changes", desc: "You get a summary at the end of the month." },
    ],
    faqs: [
      {
        q: "What's the difference between Watch and Maintain?",
        a: "Watch keeps your site safe and online. Maintain does that and gives you an hour of content updates each month.",
      },
      {
        q: "What if I don't use my hour?",
        a: "It doesn't disappear at the end of the month. Unused time builds up and refreshes every three months, so a quieter month leaves you a little more to use soon after.",
      },
      {
        q: "What if I need more than an hour?",
        a: "I'll let you know before going over. If it happens most months, Grow includes three hours and may be better value.",
      },
      {
        q: "Can you look after a site you didn't build?",
        a: "Yes, as long as I can get the access I need. If you've worked with another developer before, I'll need the access they hold, and they'll need to give it up.",
      },
      {
        q: "How does payment work?",
        a: "It's £55 a month. You can choose to pay monthly or quarterly, whichever suits you.",
      },
    ],
    closingHeading: "Ready to clear it off your list?",
    closingText: "Maintain is £55 a month. Book a free chat and tell me what's been waiting to be updated.",
    metaTitle: "Website Maintenance Plan, £55 a Month | Jorvik Web Dev",
    metaDescription:
      "Send me your website changes and consider them done. An hour of updates, monitoring and a summary each month for £55.",
  },
  {
    slug: "grow",
    category: "Maintenance",
    accent: "always improving",
    name: "Grow",
    intro: "Regular improvements, clear reporting and someone to plan the next step with.",
    price: "£95",
    priceNote: "paid monthly",
    inherits: { name: "Maintain", slug: "maintain" },
    forYou: [
      "Your website is an important source of enquiries, bookings or sales",
      "You have a list of improvements and nobody to work through it",
      "You want to know what's working, without having to read graphs",
      "You'd like a second brain when it comes to planning",
    ],
    features: [
      { title: "3 hours of updates a month", desc: "This replaces the one hour in Maintain, and gives you time for bigger jobs such as new sections, landing pages or improving a page that isn't working.", icon: "clock" },
      { title: "Priority response", desc: "Your requests go to the front of the queue.", icon: "bolt" },
      { title: "Monthly performance report", desc: "I explain how your site is doing and what it means, in plain English.", icon: "chart" },
      { title: "Quarterly strategy chat", desc: "Every three months we look at what's changed and agree what to focus on next.", icon: "chat" },
    ],
    howItWorks: [
      { title: "Free chat", desc: "We talk about your goals and where your site is now." },
      { title: "Agree the priorities", desc: "We choose what to work on first." },
      { title: "Improve and report", desc: "I do the work each month and show you how the site is performing." },
      { title: "Review", desc: "We catch up every quarter and plan the next three months." },
    ],
    faqs: [
      {
        q: "What does Grow add to Maintain?",
        a: "Three hours of updates instead of one, priority response, a monthly performance report and a quarterly strategy chat.",
      },
      {
        q: "What could we do with three hours?",
        a: "You could add a new service page, improve your enquiry form or refresh your homepage. I'll suggest ideas too, so you don't have to come up with them all.",
      },
      {
        q: "What if I don't use all my hours?",
        a: "They don't disappear at the end of the month. Unused time builds up and refreshes every three months, so a quieter month leaves you a little more to use soon after.",
      },
      {
        q: "Can I use it for a big project?",
        a: "Grow is for steady improvements. If you need a redesign or a large new feature, I'll quote for that separately so there are no surprises.",
      },
      {
        q: "How does payment work?",
        a: "It's £95 a month. You can choose to pay monthly or quarterly, whichever suits you.",
      },
    ],
    closingHeading: "Ready to keep moving forward?",
    closingText: "Grow is £95 a month. Book a free chat and tell me where you'd like your website to take you.",
    metaTitle: "Website Growth & Support Plan, £95 a Month | Jorvik Web Dev",
    metaDescription:
      "Keep improving your website with 3 hours of updates, a plain-English report each month and a quarterly strategy chat. £95 a month.",
  },
];

/** Hand-picked related packages per slug, for cross-linking the service pages. */
export const RELATED_SERVICES: Record<string, string[]> = {
  fasttrack: ["brochure", "seo-repair", "watch"],
  brochure: ["fasttrack", "keyword-research", "maintain"],
  "ux-snapshot": ["ux-deep-dive", "seo-repair", "fasttrack"],
  "ux-deep-dive": ["ux-snapshot", "keyword-research", "brochure"],
  "search-console": ["google-business-profile", "seo-repair", "keyword-research"],
  "google-business-profile": ["search-console", "seo-repair", "fasttrack"],
  "seo-repair": ["search-console", "google-business-profile", "keyword-research"],
  "keyword-research": ["seo-repair", "search-console", "brochure"],
  watch: ["maintain", "grow", "fasttrack"],
  maintain: ["watch", "grow", "search-console"],
  grow: ["maintain", "seo-repair", "ux-snapshot"],
};

/** The longer intro shown on each service page, one entry per paragraph. */
export const SERVICE_DETAILS: Record<string, string[]> = {
  fasttrack: [
    "Sometimes you just need a good website, and you need it soon. You're launching, you've outgrown your Facebook page or you're tired of saying \u201Cthe website's coming\u201D.",
    "FastTrack gives you up to five well-designed pages, built properly and ready for Google. Once your words and images are ready, your site can be live in about a week.",
    "It isn't a throwaway starter site either. It's built so you can add to it as your business grows.",
  ],
  brochure: [
    "Your website should answer questions, show off your work and bring in enquiries while you get on with the day job.",
    "Brochure is my most popular package because it gives you space to do that. You get eight pages, an easy way to make your own updates and connections to tools you already use, such as your mailing list.",
  ],
  "ux-snapshot": [
    "When you've looked at your own website a hundred times, it's hard to see it the way a new customer does. You know where everything is. They don't.",
    "A UX Snapshot gives you a fresh pair of trained eyes. UX means user experience, or how easy your site is to use. I go through your site as a customer would, note where it gets confusing and send you a short list of fixes with the most important at the top.",
    "You can make the changes yourself, hand the list to your web person or ask me to help. It's your report to use however you like.",
  ],
  "ux-deep-dive": [
    "Big website decisions are often based on a hunch, or on whoever has the strongest opinion in the room. That gets expensive when the hunch is wrong.",
    "A UX Deep Dive replaces guesswork with evidence. I look at who your customers are, what they're trying to do, how your competitors handle it and where your own site loses people. Then I turn it into a clear plan you can act on.",
  ],
  "search-console": [
    "You've got a website, but do you know whether Google can find every page? Or what people typed just before they clicked on you?",
    "Google Search Console answers both. It's free, and it's one of the most useful tools a small business can have. It's also full of graphs and warnings that aren't exactly friendly if you've never seen it before.",
    "That's where I come in. I'll set it up properly, check which of your pages Google has indexed, fix the straightforward problems and turn the data into a short list of things worth doing.",
  ],
  "google-business-profile": [
    "When someone nearby searches for what you do, they'll often see your Google Business Profile before they see your website. It's the panel with your opening hours, photos, reviews and directions.",
    "It's free to have, and very easy to set up in a hurry and forget about. Then the hours go out of date, half your services are missing and the main photo is a blurry one from 2019.",
    "I'll go through every part of your profile, fix what's wrong, fill in what's missing and show you how to keep it going in a few minutes a month.",
  ],
  "seo-repair": [
    "Your website might look great and still be hard for Google to understand. Missing page titles, muddled headings and broken links are all invisible to you, but they make it harder for the right people to find you.",
    "SEO Repair finds those problems and fixes them. You don't get a 60-page audit full of red warnings and a \u201Cgood luck\u201D. You get the work done, plus a clear summary of what changed and why.",
  ],
  "keyword-research": [
    "You might call it \u201Cbespoke soft furnishings\u201D. Your customers might be searching for \u201Cmade to measure curtains York\u201D. If your website only uses your words, those customers may never find you.",
    "Keyword research closes that gap. I find the words and questions your customers use, check what your competitors appear for and give you a list that's organised and ready to use.",
  ],
  watch: [
    "Websites need a little looking after, even when nothing on the page changes. Things need updating, and problems can appear without anyone telling you. The worst way to find out your site is down is from a customer.",
    "With Watch, I keep an eye on it for you. I check it's online, keep it updated and secure, and I'm there when you need to ask something.",
  ],
  maintain: [
    "You know the event page is out of date. You know that old price is still there. You'll get round to it when things calm down.",
    "Maintain means you don't have to. Send me your changes and I'll take care of them, with an hour of updates every month. You also get everything in Watch, so your site stays monitored and secure too.",
  ],
  grow: [
    "A website is never really finished. Your business changes, your customers ask new questions, and the site you launched two years ago might not match what you do today.",
    "Grow is for businesses that want their website to keep getting better. You get three hours of work each month, a report that explains how your site is doing and a regular chat about what to do next. It's like having a web person on your team, without having to hire one.",
  ],
};

export function getPackage(slug: string): ServicePackage | undefined {
  return SERVICE_PACKAGES.find((p) => p.slug === slug);
}
