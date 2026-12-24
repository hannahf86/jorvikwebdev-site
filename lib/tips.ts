/* =============================================================================
   Tips & Tricks posts - single source of truth for the /tips-tricks listing AND
   the homepage "Latest tips" band. Posts are listed newest first. Add a post
   here (and create its page under app/blog/<slug>/) and it appears in both
   places automatically. Mirrors the shape of lib/news.ts.
   ============================================================================= */

export type TipPost = {
  title: string;
  excerpt: string;
  href: string;
  /** Display label shown on the card, e.g. "Business", "UX", "Web design". */
  category: string;
  img: { src: string; srcSet?: string; sizes?: string; alt?: string };
};

export const TIP_POSTS: TipPost[] = [
  {
    title: "Webflow, Wix or Shopify? How to pick the right platform",
    excerpt:
      "A Webflow-certified York developer on what each platform does best, where each one bites back, and how to choose before you build. Plus what to do when none of them fits.",
    href: "/blog/webflow-vs-wix-vs-shopify-york",
    category: "Web design",
    img: {
      src: "/images/JWD---Computer.webp",
      sizes: "(max-width: 2000px) 100vw, 2000px",
      srcSet:
        "/images/JWD---Computer-p-500.webp 500w, /images/JWD---Computer-p-800.webp 800w, /images/JWD---Computer-p-1080.webp 1080w, /images/JWD---Computer-p-1600.webp 1600w, /images/JWD---Computer.webp 2000w",
    },
  },
  {
    title: "Can AI build my website?",
    excerpt:
      "Yes, it can build a decent first version. But finished-looking isn't finished. What AI tools get right and wrong, whether Google minds, and when you still need a person, from a designer who uses AI daily.",
    href: "/blog/can-ai-build-my-website",
    category: "Business",
    img: {
      src: "/images/automation-robot.webp",
      sizes: "(max-width: 1080px) 100vw, 1080px",
      srcSet:
        "/images/automation-robot-p-500.webp 500w, /images/automation-robot-p-800.webp 800w, /images/automation-robot.webp 1080w",
    },
  },
  {
    title: "Freelance web designer vs agency in York",
    excerpt:
      "What's the real difference between hiring a freelancer and an agency, and which does your business need? An honest look at cost, contact, risk and capacity.",
    href: "/blog/freelance-web-designer-vs-agency-york",
    category: "Business",
    img: {
      src: "/images/web-design-york-illustration.webp",
      sizes: "(max-width: 3843px) 100vw, 3843px",
      srcSet:
        "/images/web-design-york-illustration-p-500.webp 500w, /images/web-design-york-illustration-p-800.webp 800w, /images/web-design-york-illustration-p-1080.webp 1080w, /images/web-design-york-illustration-p-1600.webp 1600w, /images/web-design-york-illustration-p-2000.webp 2000w, /images/web-design-york-illustration-p-2600.webp 2600w, /images/web-design-york-illustration-p-3200.webp 3200w, /images/web-design-york-illustration.webp 3843w",
    },
  },
  {
    title: "Website builder vs web designer in York",
    excerpt:
      "Build it yourself on Wix, or hire someone to do it? An honest comparison of cost, time and SEO, including when a builder is genuinely the right call, from someone who builds sites for a living.",
    href: "/blog/website-builder-vs-web-designer-york",
    category: "Business",
    img: {
      src: "/images/JWD---Computer.webp",
      sizes: "(max-width: 2000px) 100vw, 2000px",
      srcSet:
        "/images/JWD---Computer-p-500.webp 500w, /images/JWD---Computer-p-800.webp 800w, /images/JWD---Computer-p-1080.webp 1080w, /images/JWD---Computer-p-1600.webp 1600w, /images/JWD---Computer.webp 2000w",
    },
  },
  {
    title: "How much does a website cost in York?",
    excerpt:
      "An honest small business pricing guide: real UK numbers for DIY builders, freelancers and agencies, plus my own packages from £495, and how to spot a quote that's quietly leaving things out.",
    href: "/blog/how-much-does-a-website-cost-in-york",
    category: "Business",
    img: {
      src: "/images/news-web-design.webp",
      sizes: "(max-width: 2048px) 100vw, 2048px",
      srcSet:
        "/images/news-web-design-p-500.webp 500w, /images/news-web-design-p-800.webp 800w, /images/news-web-design-p-1080.webp 1080w, /images/news-web-design-p-1600.webp 1600w, /images/news-web-design-p-2000.webp 2000w, /images/news-web-design.webp 2048w",
    },
  },
  {
    title: "How to find a good web designer in York",
    excerpt:
      "A plain-English guide to choosing a web designer you can trust: what to look for, the questions to ask, the red flags to avoid, and what it should cost.",
    href: "/blog/how-to-find-a-web-designer-in-york",
    category: "Business",
    img: { src: "/images/JWD---Tips.svg" },
  },
  {
    title: "10 boring jobs you can hand to a robot this week",
    excerpt:
      "Zapier emailed me 25 AI automations this morning. I read all 25 so you don't have to, and picked the ten that make the most sense for a small business, with a prompt to copy for each.",
    href: "/blog/zapier-automations-for-small-business",
    category: "Business",
    img: {
      src: "/images/automation-robot.webp",
      sizes: "(max-width: 1080px) 100vw, 1080px",
      srcSet:
        "/images/automation-robot-p-500.webp 500w, /images/automation-robot-p-800.webp 800w, /images/automation-robot.webp 1080w",
      alt: "A friendly robot handling small business admin",
    },
  },
  {
    title: "Is your website accessible? A 10-point checklist",
    excerpt:
      "Accessibility sounds like a big, scary compliance thing. It isn't. Here are 10 checks you can do in an afternoon, and most of them are free.",
    href: "/blog/website-accessibility-checklist",
    category: "UX",
    img: { src: "/images/JWD---Tips.svg" },
  },
  {
    title: "Can people actually read your website?",
    excerpt:
      "That trendy pale grey text might look gorgeous on your designer's screen. On a customer's phone, outside, it's practically invisible. Let's fix that.",
    href: "/blog/website-colour-contrast-readable-text",
    category: "Web design",
    img: {
      src: "/images/ux-design---no-bg.webp",
      sizes: "(max-width: 2048px) 100vw, 2048px",
      srcSet:
        "/images/ux-design---no-bg-p-500.webp 500w, /images/ux-design---no-bg-p-800.webp 800w, /images/ux-design---no-bg-p-1080.webp 1080w, /images/ux-design---no-bg-p-1600.webp 1600w, /images/ux-design---no-bg-p-2000.webp 2000w, /images/ux-design---no-bg.webp 2048w",
    },
  },
  {
    title: "Your website on a phone: the thumb test",
    excerpt:
      '"It works on mobile" and "it\'s nice to use on mobile" are two very different things. Grab your phone and try the thumb test.',
    href: "/blog/mobile-friendly-website-tips",
    category: "UX",
    img: {
      src: "/images/JWD---Computer.webp",
      sizes: "(max-width: 2000px) 100vw, 2000px",
      srcSet:
        "/images/JWD---Computer-p-500.webp 500w, /images/JWD---Computer-p-800.webp 800w, /images/JWD---Computer-p-1080.webp 1080w, /images/JWD---Computer-p-1600.webp 1600w, /images/JWD---Computer.webp 2000w",
    },
  },
  {
    title: "Why nobody finishes your contact form",
    excerpt:
      'People found you, liked you, and clicked "Contact"... then gave up halfway through your form. Here\'s how to stop losing enquiries at the very last step.',
    href: "/blog/contact-form-best-practices",
    category: "Business",
    img: {
      src: "/images/news-web-design.webp",
      sizes: "(max-width: 2048px) 100vw, 2048px",
      srcSet:
        "/images/news-web-design-p-500.webp 500w, /images/news-web-design-p-800.webp 800w, /images/news-web-design-p-1080.webp 1080w, /images/news-web-design-p-1600.webp 1600w, /images/news-web-design-p-2000.webp 2000w, /images/news-web-design.webp 2048w",
    },
  },
  {
    title: "Do you need an app, or just a better website?",
    excerpt:
      '"We should have an app!" Maybe. But maybe you need a better website, or a clever in-between called a PWA. Here\'s how to tell, from someone who builds all three.',
    href: "/blog/app-vs-website-small-business",
    category: "Business",
    img: { src: "/images/JWD---Tips.svg" },
  },
  {
    title: "UX Design for Small Business Owners",
    excerpt:
      'Think your website is "fine"? These 10 no-fluff UX rules explain why your visitors are leaving confused (and empty-handed). Grab a cuppa and let\'s fix it.',
    href: "/blog/ux-design-for-small-business-owners",
    category: "UX Design",
    img: {
      src: "/images/ux-design---no-bg.webp",
      sizes: "(max-width: 2048px) 100vw, 2048px",
      srcSet:
        "/images/ux-design---no-bg-p-500.webp 500w, /images/ux-design---no-bg-p-800.webp 800w, /images/ux-design---no-bg-p-1080.webp 1080w, /images/ux-design---no-bg-p-1600.webp 1600w, /images/ux-design---no-bg-p-2000.webp 2000w, /images/ux-design---no-bg.webp 2048w",
    },
  },
];

/** The n most recent tips, for the homepage "Latest tips" band. */
export function getLatestTips(n: number): TipPost[] {
  return TIP_POSTS.slice(0, n);
}
