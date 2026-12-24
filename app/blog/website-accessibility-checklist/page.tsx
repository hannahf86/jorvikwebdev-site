/* =============================================================================
   PAGE: Is your website accessible? A 10-point checklist for small businesses
         (route: /blog/website-accessibility-checklist)
   Tips & Tricks article. Uses the shared article styling (tt-hero + blog-sec
   sections) and the shared <TipsOutro />. Main keyword: website accessibility
   checklist.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Website Accessibility Checklist for Small Businesses (UK)",
  description:
    "A plain-English website accessibility checklist for UK small businesses. 10 quick checks you can do today, no jargon and no expensive audit needed.",
  path: "/blog/website-accessibility-checklist",
});

export default function WebsiteAccessibilityChecklistPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          { name: "Is your website accessible?", path: "/blog/website-accessibility-checklist" },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Website Accessibility Checklist for Small Businesses (UK)",
          description:
            "A plain-English website accessibility checklist for UK small businesses. 10 quick checks you can do today, no jargon and no expensive audit needed.",
          path: "/blog/website-accessibility-checklist",
          image: "/images/JWD---Tips.svg",
          datePublished: "2026-11-29",
        })}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · UX</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Is your website</span>
            <span className="tt-hw tt-hw-g">accessible? A</span>
            <span className="tt-hw tt-hw-t">10-point checklist</span>
          </h1>
          <p className="tt-hero-sub">
            Accessibility sounds like a big, scary compliance thing. It isn&apos;t. Here are 10
            checks you can do in an afternoon, and most of them are free.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Tips.svg"
              alt="Illustration of a checklist representing a website accessibility checklist"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Accessibility, without the fear</div>
              <h2 className="blog-title">
                An accessible website is just a website that <span className="text-span-71">works for more people</span>
              </h2>
              <div className="blog-sub-text">
                &quot;Accessibility&quot; is one of those words that makes small business owners go a bit
                pale. It sounds expensive, technical, and like something only big companies with
                legal teams need to worry about.
                <br />
                <br />
                Here&apos;s the truth: an accessible website is just a website that works for more
                people. That&apos;s it. No secret code, no special edition of your site.
                <br />
                <br />
                This website accessibility checklist won&apos;t turn you into a WCAG expert overnight.
                But it will catch the most common problems I see on small business websites, and you
                can do most of it yourself this afternoon with a cup of tea and a bit of patience.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Who it&apos;s for</div>
          <h2 className="sec-title">Who are we actually <span className="text-span-71">talking about?</span></h2>
          <p className="sec-intro">
            When people hear &quot;accessibility&quot;, they often picture one person: a blind user with
            a screen reader. They matter, absolutely. But the group of people who benefit from an
            accessible website is much, much bigger. It includes people who:
          </p>
          <ul className="post-list">
            <li>are blind or partially sighted, or colour blind</li>
            <li>are deaf or hard of hearing</li>
            <li>have dyslexia, ADHD, autism or a learning disability</li>
            <li>have arthritis, a tremor, or limited use of their hands</li>
            <li>have a temporary injury, like a broken wrist or a migraine</li>
            <li>are older and finding small text harder to read than they used to</li>
            <li>are holding a baby in one arm and their phone in the other</li>
            <li>are squinting at a screen in bright sunshine, or on a dodgy train connection</li>
          </ul>
          <p className="sec-intro">
            Some of those are permanent, some temporary, and some are just &quot;Tuesday&quot;. At some
            point, that list includes all of us. Design for the edges and everyone in the middle
            benefits too.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Why bother</div>
          <h2 className="sec-title">Why it matters <span className="text-span-71">for your business</span></h2>
          <h3 className="tip-h3">More customers</h3>
          <p className="sec-intro">
            If someone can&apos;t use your booking form, they won&apos;t email to tell you. They&apos;ll
            book with someone else. Every barrier on your website is a customer quietly walking out
            of the door.
          </p>
          <h3 className="tip-h3">Better SEO</h3>
          <p className="sec-intro">
            Many accessibility basics, like clear headings, descriptive links and image
            descriptions, are exactly what Google uses to understand your pages. An accessible site
            is usually an easier site to rank.
          </p>
          <h3 className="tip-h3">A better experience for everyone</h3>
          <p className="sec-intro">
            Clear text, simple forms and obvious buttons make your site faster and less frustrating
            to use, whoever is visiting.
          </p>
          <h3 className="tip-h3">The law</h3>
          <p className="sec-intro">
            In the UK, the Equality Act 2010 expects businesses to make reasonable adjustments so
            disabled people aren&apos;t put at a disadvantage, and that includes your website. If you
            sell to customers in the EU, the European Accessibility Act may apply too. I&apos;m not a
            lawyer, and this isn&apos;t legal advice, but &quot;we didn&apos;t think about it&quot; isn&apos;t a
            great position to be in.
          </p>
          <p className="sec-intro">
            The standard most of the web works to is called WCAG 2.2 (Web Content Accessibility
            Guidelines), usually at level AA. You don&apos;t need to read it. It&apos;s long and quite
            dry. The checklist below covers the parts that matter most for a typical small business
            site.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The checklist</div>
          <h2 className="sec-title">The 10-point <span className="text-span-71">website accessibility checklist</span></h2>

          <h3 className="tip-h3">1. Every image has alt text (or is marked as decorative)</h3>
          <p className="sec-intro">
            Alt text is a short written description of an image. Screen readers read it aloud, and
            Google reads it too. Describe what the image is for, not every detail in it. &quot;Hannah
            teaching a Webflow workshop in York&quot; beats &quot;IMG_4032.jpg&quot; or &quot;woman
            smiling&quot;. Purely decorative images, like background patterns or flourishes, should
            have empty alt text so screen readers skip them. In Webflow, you&apos;ll find this in the
            image settings, where you can tick &quot;decorative&quot;.
          </p>

          <h3 className="tip-h3">2. Your headings are in a sensible order</h3>
          <p className="sec-intro">
            Use one H1 per page (usually the page title), then H2s for the main sections, and H3s
            inside those. Don&apos;t skip levels, and don&apos;t choose a heading just because you like
            the size. You can change how it looks with styling. Why does it matter? Screen reader
            users often jump around a page by heading, like flicking through a contents page. If your
            headings are random, the page makes no sense.
          </p>

          <h3 className="tip-h3">3. Text is easy to read against its background</h3>
          <p className="sec-intro">
            Pale grey text on a white background looks elegant in a mock-up and is a nightmare to
            read in real life. Aim for a contrast ratio of at least 4.5:1 for normal text. Free tools
            will check this for you in seconds. There&apos;s a whole guide to this in{" "}
            <Link href="/blog/website-colour-contrast-readable-text" className="link-6">
              can people actually read your website?
            </Link>
          </p>

          <h3 className="tip-h3">4. You can use the whole site with just a keyboard</h3>
          <p className="sec-intro">
            This is my favourite test. Put your mouse to one side and press the Tab key. Can you
            reach every link, button and form field, in a sensible order? Can you always see where
            you are on the page? Press Enter on a button: does it work? If the focus outline (the
            ring around whatever you&apos;ve tabbed to) has been switched off to make things look
            &quot;cleaner&quot;, that&apos;s a problem. Keyboard users rely on it. You can style it to
            match your brand instead of removing it.
          </p>

          <h3 className="tip-h3">5. Links say where they go</h3>
          <p className="sec-intro">
            &quot;Click here&quot; and &quot;Read more&quot; mean nothing on their own. Screen reader
            users often pull up a list of every link on a page, and a list of twelve &quot;Read
            more&quot; links helps no one. &quot;Read our pricing guide&quot; or &quot;See the full
            menu&quot; tells everyone, including Google, what&apos;s on the other side. Clear structure like this is part of good SEO too, which is exactly what my{" "}
            <Link href="/services/seo-repair" className="link-6">
              SEO Repair
            </Link>{" "}
            service tidies up.
          </p>

          <h3 className="tip-h3">6. Forms have proper, visible labels</h3>
          <p className="sec-intro">
            Placeholder text (the grey hint inside a box) isn&apos;t a label. It disappears as soon as
            someone starts typing, so they forget what the box was for. Every field needs a visible
            label above it, connected to the field in the code. Webflow does this for you if you use
            its form label element. There&apos;s much more on this in{" "}
            <Link href="/blog/contact-form-best-practices" className="link-6">
              why nobody finishes your contact form
            </Link>
            .
          </p>

          <h3 className="tip-h3">7. Error messages explain how to fix things</h3>
          <p className="sec-intro">
            &quot;Invalid input&quot; helps nobody. &quot;Please enter a phone number with 11
            digits&quot; does. Put the message right next to the field with the problem, and never
            rely on a red border alone. Plenty of people can&apos;t tell red from green.
          </p>

          <h3 className="tip-h3">8. Videos have captions</h3>
          <p className="sec-intro">
            Captions help deaf and hard-of-hearing viewers, but also people watching on a silent
            train, people in noisy cafes, and anyone whose first language isn&apos;t English.
            YouTube&apos;s automatic captions are a decent start, but always check them. Automatic
            captions have a habit of getting names and technical words hilariously wrong.
          </p>

          <h3 className="tip-h3">9. Nothing flashes, auto-plays or moves without a way to stop it</h3>
          <p className="sec-intro">
            Auto-playing carousels, background videos and animated banners can be distracting at best
            and, for some people, genuinely harmful. If something moves for more than a few seconds,
            give people a pause button. And never, ever auto-play sound.
          </p>

          <h3 className="tip-h3">10. It still works when zoomed in to 200%</h3>
          <p className="sec-intro">
            Hold Ctrl (or Cmd on a Mac) and press + a few times. Does text overlap? Does anything
            disappear off the side of the screen? Do you have to scroll sideways to read a sentence?
            Lots of people browse zoomed in every single day, and your site should cope with it
            gracefully.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Free help</div>
          <h2 className="sec-title">Free tools to help <span className="text-span-71">you check</span></h2>
          <ul className="post-list">
            <li>
              <strong>WAVE (wave.webaim.org):</strong> paste in your web address and it flags missing
              alt text, low contrast, empty links and heading problems, right on top of your page.
            </li>
            <li>
              <strong>Lighthouse:</strong> built into Google Chrome. Right-click anywhere on your
              page, choose Inspect, then open the Lighthouse tab and run the Accessibility report.
            </li>
            <li>
              <strong>Your own keyboard:</strong> honestly, the best test there is.
            </li>
            <li>
              <strong>Your phone&apos;s screen reader:</strong> VoiceOver on iPhone or TalkBack on
              Android. Turn it on for five minutes and try to use your site. It&apos;s humbling, and
              incredibly useful.
            </li>
          </ul>
          <p className="sec-intro">
            Automated tools only catch some issues, so treat a good score as a starting point, not a
            certificate.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Mythbusting</div>
          <h2 className="sec-title">Three accessibility myths <span className="text-span-71">I hear a lot</span></h2>
          <h3 className="tip-h3">&quot;None of my customers are disabled.&quot;</h3>
          <p className="sec-intro">
            You don&apos;t know that, and neither do I. Most disabilities aren&apos;t visible, and
            people who hit a barrier on your site simply leave.
          </p>
          <h3 className="tip-h3">&quot;Accessible websites look boring.&quot;</h3>
          <p className="sec-intro">
            Not at all. Some of the most beautiful sites on the web are also highly accessible. Good
            accessibility is mostly good design: clear, confident and easy to use.
          </p>
          <h3 className="tip-h3">&quot;It&apos;s too expensive.&quot;</h3>
          <p className="sec-intro">
            Fixing accessibility after a site is built can take time. Building it in from the start
            costs very little. And most of this checklist is free to fix yourself.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">One more thing</div>
          <h2 className="sec-title">Bonus: add an <span className="text-span-71">accessibility statement</span></h2>
          <p className="sec-intro">
            An accessibility statement is a short page saying what you&apos;ve done to make your site
            accessible, anything you know still needs work, and how people can contact you if they
            have a problem. It shows you care, and it gives people a way to reach you instead of just
            leaving. Link it in your footer.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Where to start</div>
          <h2 className="sec-title">Start small, <span className="text-span-71">keep going</span></h2>
          <p className="sec-intro">
            You don&apos;t have to fix everything at once. Pick three things from this list and sort
            them this week. Then pick three more next month. Progress beats perfection, every time.
          </p>
          <p className="sec-intro">
            If you&apos;d like a second pair of eyes, accessibility is my thing. I can run a friendly
            accessibility audit as part of my{" "}
            <Link href="/#services" className="link-6">
              web design services
            </Link>{" "}
            and give you a plain-English list of fixes, in order of what matters most, with no jargon
            and no judgement.{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free chat →
            </a>
          </p>
        </div>
      </section>

      <TipsOutro sub="Reading about accessibility is one thing. Having it checked and fixed while you focus on running your business is another. That's what I'm here for." />
    </>
  );
}
