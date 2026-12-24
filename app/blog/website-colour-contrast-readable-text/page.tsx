/* =============================================================================
   PAGE: Can people actually read your website? Colour contrast and text tips
         (route: /blog/website-colour-contrast-readable-text)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: website colour contrast.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Website Colour Contrast & Readable Text: A Small Business Guide",
  description:
    "Is your website hard to read? Learn how colour contrast, font size and line spacing affect your visitors, plus free tools to check your site in minutes.",
  path: "/blog/website-colour-contrast-readable-text",
});

export default function WebsiteColourContrastPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          { name: "Can people actually read your website?", path: "/blog/website-colour-contrast-readable-text" },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Website Colour Contrast & Readable Text: A Small Business Guide",
          description:
            "Is your website hard to read? Learn how colour contrast, font size and line spacing affect your visitors, plus free tools to check your site in minutes.",
          path: "/blog/website-colour-contrast-readable-text",
          image: "/images/ux-design---no-bg.webp",
          datePublished: "2026-11-29",
        })}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Web design</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Can people</span>
            <span className="tt-hw tt-hw-g">actually read</span>
            <span className="tt-hw tt-hw-t">your website?</span>
          </h1>
          <p className="tt-hero-sub">
            That trendy pale grey text might look gorgeous on your designer&apos;s screen. On a
            customer&apos;s phone, outside, it&apos;s practically invisible. Let&apos;s fix that.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/ux-design---no-bg.webp"
              alt="Illustration representing readable website text and good colour contrast"
              sizes="(max-width: 2048px) 100vw, 2048px"
              srcSet="/images/ux-design---no-bg-p-500.webp 500w, /images/ux-design---no-bg-p-800.webp 800w, /images/ux-design---no-bg-p-1080.webp 1080w, /images/ux-design---no-bg-p-1600.webp 1600w, /images/ux-design---no-bg-p-2000.webp 2000w, /images/ux-design---no-bg.webp 2048w"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">It looks lovely. Nobody can read it.</div>
              <h2 className="blog-title">
                Website colour contrast is one of the <span className="text-span-71">quickest wins</span> there is
              </h2>
              <div className="blog-sub-text">
                I see it all the time. A beautiful small business website with soft grey text on a
                white background, a delicate script font for the paragraphs, and buttons in a gentle
                pastel that matches the logo perfectly. It looks lovely. Nobody can read it.
                <br />
                <br />
                If people have to squint, they don&apos;t read. They scroll, skim, get a vague sense
                of unease, and leave. They won&apos;t tell you it was because your text was too pale.
                They&apos;ll just go and find someone whose website was easier.
                <br />
                <br />
                The good news? Website colour contrast and readable text are some of the quickest
                wins in web design. They don&apos;t need a redesign, and most fixes cost nothing but a
                few minutes in your website builder. Let&apos;s go through it.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Why it matters</div>
          <h2 className="sec-title">Why readability matters <span className="text-span-71">more than you think</span></h2>
          <p className="sec-intro">
            Most people don&apos;t read websites word by word. They scan. Their eyes jump to headings,
            bold bits, buttons and the first few words of each paragraph, looking for the thing they
            came for. If your text is hard to see, scanning becomes hard work, and people give up
            quickly.
          </p>
          <p className="sec-intro">
            Now add real life. Your customers aren&apos;t sitting in a dimly lit studio with a
            calibrated monitor. They&apos;re on a phone with the brightness turned down to save
            battery, on a bus, at the school gate, or outside in the sunshine. Text that looks fine
            on your laptop can disappear completely in those conditions.
          </p>
          <p className="sec-intro">
            And then there&apos;s everyone who finds reading harder to begin with: people with low
            vision, people with dyslexia, older visitors whose eyes aren&apos;t what they were, and
            anyone tired at the end of a long day. Readable text helps all of them, and it helps
            everyone else too.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">The basics</div>
          <h2 className="sec-title">What is <span className="text-span-71">website colour contrast?</span></h2>
          <p className="sec-intro">
            Contrast is the difference in brightness between your text and whatever is behind it.
            Black text on a white background has the most contrast possible. Light grey on white has
            very little. Yellow on white has almost none.
          </p>
          <p className="sec-intro">
            Contrast is measured as a ratio, from 1:1 (no difference at all, so invisible) to 21:1
            (black on white). The accessibility guidelines most of the web works to, WCAG 2.2 at
            level AA, ask for these minimums:
          </p>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col">What it applies to</th>
                  <th scope="col">Minimum contrast ratio</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Normal body text</td>
                  <td>4.5:1</td>
                </tr>
                <tr>
                  <td>Large text (roughly 24px, or about 19px if bold)</td>
                  <td>3:1</td>
                </tr>
                <tr>
                  <td>Buttons, form borders and icons people need to see</td>
                  <td>3:1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sec-intro">
            Those are minimums, not targets. Going higher is always better for body text. And you
            don&apos;t need to do any maths: free tools give you the ratio instantly (more on those
            below).
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Brand colours</div>
          <h2 className="sec-title">&quot;But my <span className="text-span-71">brand colours…&quot;</span></h2>
          <p className="sec-intro">
            This is where most contrast problems come from. Lots of lovely brand colours, especially
            bright greens, oranges, yellows, pinks and light blues, fail contrast when you put white
            text on top of them. Or when you use them as text on a white background. You don&apos;t
            have to change your brand. Here&apos;s what I usually suggest instead:
          </p>
          <ul className="post-list">
            <li>
              <strong>Use a darker shade for text and buttons.</strong> Keep your original brand
              colour for decorative things like illustrations, borders and backgrounds, and use a
              slightly deeper version where people need to read something.
            </li>
            <li>
              <strong>Flip it.</strong> If white text on your brand colour fails, try dark text on it
              instead. Sometimes that&apos;s all it takes.
            </li>
            <li>
              <strong>Build a small palette.</strong> A brand with one dark, one light and one or two
              accent colours, each with a light and dark shade, gives you plenty of combinations that
              pass.
            </li>
          </ul>
          <p className="sec-intro">
            A good designer will make your brand work accessibly without losing what makes it yours.
            If anything, a confident, readable palette makes a brand look more professional.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Quick wins</div>
          <h2 className="sec-title">Seven ways to make your website <span className="text-span-71">easier to read</span></h2>

          <h3 className="tip-h3">1. Darken your body text</h3>
          <p className="sec-intro">
            Swap that light grey for a dark charcoal. You&apos;ll keep the soft, modern feel without
            making anyone squint. You don&apos;t need pure black; something like #262626 on white is
            easy on the eyes and passes comfortably.
          </p>
          <h3 className="tip-h3">2. Make your body text at least 16px</h3>
          <p className="sec-intro">
            Anything smaller is hard work on a phone. Lots of older templates use 14px or even 12px
            for paragraphs. Bump it up to 16px or 18px and your whole site instantly feels calmer and
            more confident. Small print belongs in contracts, not on your homepage.
          </p>
          <h3 className="tip-h3">3. Give your lines some breathing room</h3>
          <p className="sec-intro">
            Line height (the space between lines of text) of around 1.5 times the font size makes
            paragraphs much easier to follow, especially for people with dyslexia. Cramped lines make
            the eye jump to the wrong row.
          </p>
          <h3 className="tip-h3">4. Watch your line length</h3>
          <p className="sec-intro">
            Very long lines are tiring, because your eye has to travel all the way back to find the
            start of the next line. Aim for roughly 60 to 80 characters per line on desktop. If your
            text stretches the full width of a big screen, put it in a narrower container.
          </p>
          <h3 className="tip-h3">5. Save fancy fonts for headings</h3>
          <p className="sec-intro">
            Script, handwritten and decorative fonts can look gorgeous in a big heading. In a
            paragraph, they slow everyone down. Pair your personality font with a plain, simple font
            for body text. Your brand still shines through, and people can actually read your words.
          </p>
          <h3 className="tip-h3">6. Don&apos;t justify your text</h3>
          <p className="sec-intro">
            Justified text (straight edges on both sides) creates uneven gaps between words, sometimes
            forming &quot;rivers&quot; of white space down the page. These are distracting for everyone
            and particularly hard for dyslexic readers. Left-aligned text is easier to read.
          </p>
          <h3 className="tip-h3">7. Go easy on the capitals and italics</h3>
          <p className="sec-intro">
            Long passages in ALL CAPS or italics are harder to read, because we recognise words partly
            by their shape. Use them sparingly for short labels or emphasis, not whole paragraphs. And
            capitals in a heading can read as shouting.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Colour blindness</div>
          <h2 className="sec-title">Don&apos;t rely on <span className="text-span-71">colour alone</span></h2>
          <p className="sec-intro">
            Around 1 in 12 men and 1 in 200 women have some form of colour vision deficiency. So if
            the only way of spotting a link is &quot;it&apos;s blue&quot;, or the only sign of a form
            error is &quot;the box turns red&quot;, some of your visitors will miss it completely. A
            few easy fixes:
          </p>
          <ul className="post-list">
            <li>Underline links in your body text, so they stand out without relying on colour.</li>
            <li>Add a written message or an icon to errors, not just a red border.</li>
            <li>Label charts and graphs directly, rather than relying on a colour key.</li>
            <li>
              In menus and tabs, show the selected item with a line, bold text or a shape, not just a
              colour change.
            </li>
          </ul>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Watch out</div>
          <h2 className="sec-title">Text on images: <span className="text-span-71">tread carefully</span></h2>
          <p className="sec-intro">
            White text over a photo looks dramatic in a hero banner, right up until the photo has a
            bright sky or a white wall exactly where your words sit. Contrast changes across a photo,
            so part of your headline might be readable and part might vanish.
          </p>
          <p className="sec-intro">
            If you use text on images, add a dark overlay behind the text, or put the text on a solid
            block of colour. Then check it on your phone, outside, on a sunny day. On mobile, the
            image often gets cropped differently, so check that too.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Plain English</div>
          <h2 className="sec-title">Readable <span className="text-span-71">words matter too</span></h2>
          <p className="sec-intro">
            Contrast and fonts make text easy to see. Your writing makes it easy to understand. A few
            habits help:
          </p>
          <ul className="post-list">
            <li>Keep paragraphs short, two to four sentences is plenty on the web.</li>
            <li>Use clear, descriptive headings so people can find what they need.</li>
            <li>Write like you talk. Plain English beats jargon every time.</li>
            <li>Put the most important information first.</li>
          </ul>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Free help</div>
          <h2 className="sec-title">Free tools to <span className="text-span-71">check your site</span></h2>
          <ul className="post-list">
            <li>
              <strong>WebAIM Contrast Checker (webaim.org/resources/contrastchecker):</strong> pop in
              two colour codes and get an instant pass or fail.
            </li>
            <li>
              <strong>Chrome DevTools:</strong> right-click any text, choose Inspect, and click the
              little colour swatch in the styles panel. It shows the contrast ratio right there, and
              even suggests a colour that passes.
            </li>
            <li>
              <strong>WAVE (wave.webaim.org):</strong> scans a whole page and flags every
              low-contrast bit of text.
            </li>
            <li>
              <strong>Your phone, outdoors:</strong> still one of the best tests going.
            </li>
          </ul>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Try it now</div>
          <h2 className="sec-title">A five-minute <span className="text-span-71">readability check</span></h2>
          <p className="sec-intro">Open your homepage on your phone and ask yourself:</p>
          <ol className="post-list">
            <li>Can I read the body text comfortably without zooming in?</li>
            <li>Do the buttons stand out, and can I read the words on them?</li>
            <li>Can I spot the links without hunting for them?</li>
            <li>Is any text sitting over a busy photo?</li>
            <li>Do the paragraphs feel open and easy, or dense and cramped?</li>
          </ol>
          <p className="sec-intro">
            If you answered &quot;hmm&quot; to any of these, you&apos;ve found your first quick win.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Wrapping up</div>
          <h2 className="sec-title">Readable <span className="text-span-71">is beautiful</span></h2>
          <p className="sec-intro">
            Good design isn&apos;t about how a website looks in a mock-up. It&apos;s about whether real
            people, on real phones, in real lighting, can read it and do what they came to do. Clear,
            confident text is a sign of a clear, confident business.
          </p>
          <p className="sec-intro">
            Want me to check your site? A{" "}
            <Link href="/services/ux-snapshot" className="link-6">
              UX Snapshot
            </Link>{" "}
            from £195 looks at contrast, text size and readability across desktop and mobile, and tells
            you exactly what to change, without telling you to throw away your brand. It pairs nicely
            with the{" "}
            <Link href="/blog/website-accessibility-checklist" className="link-6">
              10-point accessibility checklist
            </Link>
            .{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free chat →
            </a>
          </p>
        </div>
      </section>

      <TipsOutro sub="Reading about contrast and readable text is one thing. Having your whole site checked while you focus on running your business is another. That's what I'm here for." />
    </>
  );
}
