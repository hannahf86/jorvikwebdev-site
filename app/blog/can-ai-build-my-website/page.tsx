/* =============================================================================
   PAGE: Can AI build my website?
         (route: /blog/can-ai-build-my-website)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: can ai build my website / ai web designer york.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Can AI Build My Website? What a York Web Designer Really Thinks",
  description:
    "Can AI build your website? Yes, a decent first version. Here's what AI tools get right and wrong, and when you still need a person, from a York web designer who uses AI daily.",
  path: "/blog/can-ai-build-my-website",
});

const FAQS = [
  {
    q: "Can AI build my website?",
    a: "Yes. You can describe your business in a chat box and come back to a website with pages, pictures and buttons. AI can build a decent-looking first version quickly and cheaply. What it can't do is tell whether that version is right for your customers, and that is the part that brings in work.",
  },
  {
    q: "What does AI get wrong when building a website?",
    a: "It doesn't know your business, so it writes the same generic copy a similar business anywhere would get. It fills gaps with guesses, sometimes inventing prices or reviews, so check every fact. It doesn't ask awkward questions like why your current form gets no enquiries. And it can miss people out, getting colour contrast, labels or keyboard access wrong, so accessibility needs a human check.",
  },
  {
    q: "Will Google penalise a website made with AI?",
    a: "Not simply for being made with AI. Google's guidance is mostly about whether the content is useful to the people reading it. What gets you into trouble is churning out lots of near-identical pages that add nothing. One good page about your work, checked by you, is fine. The bigger risk for most small businesses is blending in by saying the same as everyone else.",
  },
  {
    q: "When is an AI-built website good enough?",
    a: "Give it a go if you're testing an idea and want something online this week, you need a simple page with your services and contact details, you're happy to rewrite the words so they sound like you, or you want a rough version to show a designer. Before you publish, fact-check it, swap in your own photos, rewrite the opening, test it on your phone and check who owns it.",
  },
  {
    q: "When do I still need a web designer instead of AI?",
    a: "Get help if your website needs to bring in enquiries and isn't, you're taking payments, bookings or personal information, you're not sure what to say or who you're saying it to, you've had something built with AI and are now scared to touch it, or you'd simply rather get on with your own job. A UX Snapshot from £195 reviews an AI-built site; FastTrack from £495 builds a new one.",
  },
];

export default function CanAiBuildMyWebsitePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "Can AI build my website?",
            path: "/blog/can-ai-build-my-website",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Can AI Build My Website? What a York Web Designer Really Thinks",
          description:
            "Can AI build your website? Yes, a decent first version. Here's what AI tools get right and wrong, and when you still need a person.",
          path: "/blog/can-ai-build-my-website",
          image: "/images/automation-robot.webp",
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Can AI build</span>
            <span className="tt-hw tt-hw-g">my website?</span>
            <span className="tt-hw tt-hw-t">An honest take</span>
          </h1>
          <p className="tt-hero-sub">
            Yes, it can build a good-looking first version. The catch is that finished-looking and
            finished aren&apos;t the same thing. Here&apos;s where AI helps and where it falls over.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/automation-robot.webp"
              alt="A friendly robot building a website"
              sizes="(max-width: 1080px) 100vw, 1080px"
              srcSet="/images/automation-robot-p-500.webp 500w, /images/automation-robot-p-800.webp 800w, /images/automation-robot.webp 1080w"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">The honest take</div>
              <h2 className="blog-title">
                Yes, but <span className="text-span-71">read the small print</span>
              </h2>
              <div className="blog-sub-text">
                Yes, it can. You can describe your business in a chat box, go and put the kettle on, and
                come back to a website with pages, pictures and a button that says &quot;Get
                started&quot;.
                <br />
                <br />
                As somebody who builds websites for a living, you might think I&apos;d be worried about
                that. I use AI most days, so I&apos;ve had a good look at what it does well and where it
                falls over. This is where I&apos;ve landed.
                <br />
                <br />
                <strong>The short answer:</strong> AI can build you a decent-looking first version,
                quickly and cheaply. It can&apos;t tell whether that version is right for your customers,
                and that&apos;s the bit that brings in work.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">What it can do</div>
          <h2 className="sec-title">
            What can AI <span className="text-span-71">actually do?</span>
          </h2>
          <p className="sec-intro">
            More than it could even a year ago. There are two main types of tool you&apos;ll come across:
          </p>
          <ul className="post-list">
            <li>
              <strong>Website builders with AI added.</strong> Wix has one called Harmony, and Squarespace
              has Blueprint AI. You answer some questions or describe what you want, and it puts together
              the layout, words and images for you to edit. These are the AI-powered version of the{" "}
              <Link href="/blog/website-builder-vs-web-designer-york" className="link-6">
                website builders I compared here
              </Link>
              .
            </li>
            <li>
              <strong>AI tools that write the code.</strong> Lovable is a well-known one. You type what
              you want, and it builds a working site or app.
            </li>
          </ul>
          <p className="sec-intro">
            For a simple site, the first type is the easier place to start. You get a normal editor
            afterwards, so you can change things by hand when the AI has got the wrong end of the stick.
          </p>
          <p className="sec-intro">
            The second type is clever, but you can end up with code you don&apos;t understand. That&apos;s
            fine until something breaks.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">The blind spots</div>
          <h2 className="sec-title">
            What does AI <span className="text-span-71">get wrong?</span>
          </h2>
          <ul className="post-list">
            <li>
              <strong>It doesn&apos;t know your business.</strong> It knows what websites for businesses
              like yours tend to look like. So a York café gets the same cheerful paragraph as a café in
              Bristol, and neither mentions the thing that people actually come in for.
            </li>
            <li>
              <strong>It fills gaps with guesses.</strong> Leave something out and it may make something
              up. I&apos;d check every price, opening hour, qualification and review before you publish.
              If there&apos;s a glowing testimonial from someone called Sarah J. and you&apos;ve never met
              her, take it down.
            </li>
            <li>
              <strong>It doesn&apos;t ask awkward questions.</strong> You ask for a homepage and you get a
              homepage. It&apos;s unlikely to ask why nobody is filling in the form on the one you&apos;ve
              already got.
            </li>
            <li>
              <strong>It can miss people out.</strong> Pale grey text on a white background looks lovely
              until somebody can&apos;t read it. AI tools don&apos;t always get contrast, labels or
              keyboard access right, so those need checking by a person. I have a{" "}
              <Link href="/blog/website-accessibility-checklist" className="link-6">
                10-point accessibility checklist
              </Link>{" "}
              you can use.
            </li>
          </ul>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Search engines</div>
          <h2 className="sec-title">
            Will Google <span className="text-span-71">penalise an AI website?</span>
          </h2>
          <p className="sec-intro">
            Not simply for being made with AI.{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"
              className="link-6"
            >
              Google&apos;s guidance
            </a>{" "}
            is mostly about whether the content is useful. What can get you into trouble is churning out
            lots of pages that don&apos;t add anything for the people reading them.
          </p>
          <p className="sec-intro">
            So one good page about your work, checked by you, is fine. Forty near-identical pages for
            every village between York and Malton is asking for trouble, whoever wrote them.
          </p>
          <p className="sec-intro">
            The bigger problem for most small businesses is blending in. If your page says the same as
            everybody else&apos;s, you haven&apos;t given Google or your customers much of a reason to
            pick you.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Behind the scenes</div>
          <h2 className="sec-title">
            Do I <span className="text-span-71">use AI?</span>
          </h2>
          <p className="sec-intro">
            I do, and I think any web designer should be happy to tell you if they do too.
          </p>
          <p className="sec-intro">
            I use it to think things through, to help with first drafts and to speed up coding. When I{" "}
            <Link href="/news/why-i-built-my-own-client-portal" className="link-6">
              built my client portal
            </Link>
            , I had an AI coding assistant helping me. Before that, I&apos;d sketched the screens by hand,
            designed them in Figma and decided how it should all work.
          </p>
          <p className="sec-intro">
            That&apos;s the order I like. I make the decisions, AI helps with some of the legwork, and I
            check everything before it gets anywhere near a client.
          </p>
          <p className="sec-intro">
            I see it as a very fast assistant who never gets tired and is sometimes confidently wrong. You
            wouldn&apos;t let that person send things out without reading them first.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Good enough?</div>
          <h2 className="sec-title">
            When is an AI website <span className="text-span-71">good enough?</span>
          </h2>
          <p className="sec-intro">Give it a go if:</p>
          <ul className="post-list">
            <li>You&apos;re trying out an idea and want something online this week</li>
            <li>You need a simple page with your services and contact details</li>
            <li>You&apos;re happy to rewrite the words so they sound like you</li>
            <li>You want a rough version to show a designer what you have in mind</li>
          </ul>
          <p className="sec-intro">
            That last one is really useful, by the way. If a client turned up with an AI mock-up and said
            &quot;a bit like this, but not this&quot;, I&apos;d be delighted.
          </p>
          <p className="sec-intro">Before you publish, do these five things:</p>
          <ol className="post-list">
            <li>
              <strong>Fact-check it.</strong> Read every line and take out anything that isn&apos;t true.
            </li>
            <li>
              <strong>Swap in your own photos.</strong> A slightly wonky picture of your real shop beats a
              perfect one of a shop that doesn&apos;t exist.
            </li>
            <li>
              <strong>Rewrite the opening.</strong> Say what you do, who it&apos;s for and where you are.
            </li>
            <li>
              <strong>Test it on your phone.</strong> Fill in the contact form and make sure the message
              arrives.
            </li>
            <li>
              <strong>Check who owns what.</strong> Find out what happens to the site if you stop paying.
            </li>
          </ol>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Still need a person</div>
          <h2 className="sec-title">
            When do you still <span className="text-span-71">need a person?</span>
          </h2>
          <p className="sec-intro">I&apos;d get some help if:</p>
          <ul className="post-list">
            <li>Your website needs to bring in enquiries, and it isn&apos;t</li>
            <li>You&apos;re taking payments, bookings or personal information</li>
            <li>You&apos;re not sure what to say or who you&apos;re saying it to</li>
            <li>You&apos;ve had something built with AI, and now you&apos;re scared to touch it</li>
            <li>You&apos;d simply rather be getting on with your own job</li>
          </ul>
          <p className="sec-intro">
            It doesn&apos;t have to mean starting again. If you already have an AI-built site, a{" "}
            <Link href="/services/ux-snapshot" className="link-6">
              UX Snapshot
            </Link>{" "}
            is from £195 and gives you a list of what to fix first. If you&apos;d like a new one,{" "}
            <Link href="/services/fasttrack" className="link-6">
              FastTrack
            </Link>{" "}
            is from £495 for up to 5 pages, with SEO included.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The verdict</div>
          <h2 className="sec-title">
            So, should you let <span className="text-span-71">AI build it?</span>
          </h2>
          <p className="sec-intro">
            For a first go, why not? It&apos;s cheap, it&apos;s quick, and you&apos;ll learn a lot about
            what you do and don&apos;t want.
          </p>
          <p className="sec-intro">
            Just don&apos;t mistake finished-looking for finished. Somebody still needs to know your
            customers, check the facts and decide what the site is for. That can be you, or it can be me.
          </p>
          <p className="sec-intro">
            If you&apos;d like a second opinion on something AI has made for you,{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              book a free 30-minute chat
            </a>{" "}
            and we&apos;ll look at it together. I promise not to be rude about it.
          </p>
        </div>
      </section>

      <TipsOutro sub="Had a go with AI and want a second opinion before you publish? Book a free chat and we'll look at it together, honestly and with no pressure." />
    </>
  );
}
