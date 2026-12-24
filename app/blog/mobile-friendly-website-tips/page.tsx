/* =============================================================================
   PAGE: Your website on a phone: the thumb test
         (route: /blog/mobile-friendly-website-tips)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: mobile friendly website.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Is Your Website Mobile Friendly? 10 Tips for Small Businesses",
  description:
    "Most of your visitors are on their phones. Try the thumb test and 10 simple tips to make your small business website properly mobile friendly.",
  path: "/blog/mobile-friendly-website-tips",
});

export default function MobileFriendlyWebsitePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          { name: "Your website on a phone: the thumb test", path: "/blog/mobile-friendly-website-tips" },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Is Your Website Mobile Friendly? 10 Tips for Small Businesses",
          description:
            "Most of your visitors are on their phones. Try the thumb test and 10 simple tips to make your small business website properly mobile friendly.",
          path: "/blog/mobile-friendly-website-tips",
          image: "/images/JWD---Computer.webp",
          datePublished: "2026-11-29",
        })}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · UX</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Your website</span>
            <span className="tt-hw tt-hw-g">on a phone:</span>
            <span className="tt-hw tt-hw-t">the thumb test</span>
          </h1>
          <p className="tt-hero-sub">
            &quot;It works on mobile&quot; and &quot;it&apos;s nice to use on mobile&quot; are two very
            different things. Grab your phone and try the thumb test.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Computer.webp"
              alt="Illustration of a device representing a mobile friendly website"
              sizes="(max-width: 2000px) 100vw, 2000px"
              srcSet="/images/JWD---Computer-p-500.webp 500w, /images/JWD---Computer-p-800.webp 800w, /images/JWD---Computer-p-1080.webp 1080w, /images/JWD---Computer-p-1600.webp 1600w, /images/JWD---Computer.webp 2000w"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Go on, I&apos;ll wait</div>
              <h2 className="blog-title">
                A mobile friendly website isn&apos;t a nice extra any more, <span className="text-span-71">it&apos;s the main event</span>
              </h2>
              <div className="blog-sub-text">
                Let&apos;s start with a quick experiment. Pick up your phone, open your own website,
                and try to do the one thing you most want customers to do. Book an appointment. Buy
                something. Call you. Send an enquiry. Use one hand, and only your thumb. Go on, I&apos;ll
                wait.
                <br />
                <br />
                For lots of small business owners, this is a bit of an eye-opener. The site technically
                &quot;works&quot; on mobile. Nothing is broken. But the buttons are tiny, the menu is
                fiddly, the phone number isn&apos;t tappable, a pop-up covers half the screen, and the
                booking form needs the reflexes of a fighter pilot.
                <br />
                <br />
                That&apos;s the gap between a site that works on a phone and a site that&apos;s genuinely
                nice to use on a phone. And it matters more than ever.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Why it matters</div>
          <h2 className="sec-title">Why mobile <span className="text-span-71">matters so much</span></h2>
          <p className="sec-intro">
            For most small businesses, the majority of website visitors now arrive on a phone. Think
            about how you find a local business yourself: a quick search while you&apos;re out, a tap
            on a link from Instagram, a look at opening times while you&apos;re parked outside. Very
            few people sit down at a desktop computer to find a hairdresser, a plumber or a coffee
            shop.
          </p>
          <p className="sec-intro">
            Google knows this too. It mainly looks at the mobile version of your website when deciding
            how to rank it in search results. If your mobile site is slow, cluttered or awkward, that
            can hold back your SEO, even if your desktop site is gorgeous. So a mobile friendly website
            isn&apos;t a nice extra any more. For most small businesses, it&apos;s the main event.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">A distinction</div>
          <h2 className="sec-title">&quot;Responsive&quot; isn&apos;t the same <span className="text-span-71">as &quot;mobile friendly&quot;</span></h2>
          <p className="sec-intro">
            Most modern website builders, including Webflow, Squarespace and Wix, are responsive. That
            means the layout squishes, stacks and resizes to fit a smaller screen. That&apos;s a good
            start. But a squished desktop site isn&apos;t the same as a site designed for phones.
            Mobile friendly means thinking about how people actually hold and use their phones:
          </p>
          <ul className="post-list">
            <li>
              <strong>One-handed.</strong> Lots of people use their phone with one hand, scrolling and
              tapping with their thumb.
            </li>
            <li>
              <strong>On the move.</strong> Walking, on a bus, in a queue, waiting for the kettle.
            </li>
            <li>
              <strong>Half-distracted.</strong> Kids, notifications, conversations. Attention is short.
            </li>
            <li>
              <strong>On patchy signal.</strong> Not everyone has fast Wi-Fi. Plenty of people browse
              on 4G in a car park.
            </li>
          </ul>
          <p className="sec-intro">
            Designing for that context is what turns a responsive site into a properly mobile friendly
            one.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The tips</div>
          <h2 className="sec-title">10 tips for a properly <span className="text-span-71">mobile friendly website</span></h2>

          <h3 className="tip-h3">1. Make buttons big enough for real thumbs</h3>
          <p className="sec-intro">
            Fingers are much less precise than a mouse pointer. Tap targets (buttons, links, icons)
            should be at least 44 pixels square, which is Apple&apos;s own guideline, with some space
            between them. If people keep tapping the wrong link, they&apos;ll get frustrated and give
            up.
          </p>
          <h3 className="tip-h3">2. Put the important stuff in the thumb zone</h3>
          <p className="sec-intro">
            When you hold a phone in one hand, the bottom and middle of the screen are easy to reach.
            The top corners are a stretch. Think about that when you place your most important buttons.
            Lots of businesses add a sticky &quot;Book now&quot; or &quot;Call us&quot; bar along the
            bottom of the screen on mobile, so it&apos;s always within easy reach.
          </p>
          <h3 className="tip-h3">3. Make your phone number, email and address tappable</h3>
          <p className="sec-intro">
            Nobody wants to memorise or copy a phone number by hand. Make it a link that opens the
            phone app. Do the same for your email address and link your address to a map. In most
            website builders, it&apos;s a simple tel:, mailto: or map link, and it takes two minutes.
          </p>
          <h3 className="tip-h3">4. Keep your menu simple</h3>
          <p className="sec-intro">
            Five or six menu items is plenty. If your mobile menu scrolls, it&apos;s trying to do too
            much. Put your most important action, often &quot;Contact&quot; or &quot;Book&quot;, outside
            the menu as a clear button, so people don&apos;t have to hunt for it behind the burger icon.
          </p>
          <h3 className="tip-h3">5. Cut the pop-ups</h3>
          <p className="sec-intro">
            A pop-up that covers the whole screen the moment someone arrives is annoying on a desktop
            and infuriating on a phone, especially when the little cross to close it is microscopic.
            Google isn&apos;t a fan either. If you really need a pop-up, wait until someone has scrolled
            a bit, keep it small, and make it easy to close.
          </p>
          <h3 className="tip-h3">6. Shrink your images</h3>
          <p className="sec-intro">
            Huge photos are the most common reason small business websites are slow on mobile. Resize
            images to the size they actually display, and use modern formats like WebP or AVIF. Webflow
            can convert images for you. A hero image doesn&apos;t need to be a 6MB photo straight off
            your camera.
          </p>
          <h3 className="tip-h3">7. Make forms phone-friendly</h3>
          <p className="sec-intro">
            Typing on a phone is fiddly, so ask for as little as possible. Use big input boxes in a
            single column, and set up each field so the right keyboard appears: a number pad for phone
            numbers, an @ key for email. Small details, big difference. There&apos;s a whole guide in{" "}
            <Link href="/blog/contact-form-best-practices" className="link-6">
              why nobody finishes your contact form
            </Link>
            .
          </p>
          <h3 className="tip-h3">8. Keep text readable without zooming</h3>
          <p className="sec-intro">
            If people have to pinch and zoom to read your text, it&apos;s too small. Use body text of
            at least 16px, with plenty of space between lines, and make sure text never runs off the
            edge of the screen. More on this in{" "}
            <Link href="/blog/website-colour-contrast-readable-text" className="link-6">
              can people actually read your website?
            </Link>
          </p>
          <h3 className="tip-h3">9. Rethink your layout, don&apos;t just stack it</h3>
          <p className="sec-intro">
            On mobile, a three-column section becomes one long column. Sometimes that&apos;s fine.
            Sometimes it means people scroll past ten paragraphs before they reach your contact button.
            Look at the order of things on mobile, and move the important stuff up. Hide what
            isn&apos;t needed, or tuck it into an accordion. Not sure what to cut? A{" "}
            <Link href="/services/ux-snapshot" className="link-6">
              UX Snapshot review
            </Link>{" "}
            gives you a prioritised list of what to fix first.
          </p>
          <h3 className="tip-h3">10. Avoid hover-only features</h3>
          <p className="sec-intro">
            There&apos;s no hover on a touchscreen. If information only appears when someone hovers over
            an image, or a dropdown menu only opens on hover, phone users will never see it. Make sure
            everything works with a tap.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Speed</div>
          <h2 className="sec-title">Speed: the silent <span className="text-span-71">mobile killer</span></h2>
          <p className="sec-intro">
            People are impatient on phones. If a page takes too long to appear, many visitors will
            leave before they&apos;ve seen anything at all. And slow mobile pages can affect how Google
            ranks you.
          </p>
          <p className="sec-intro">
            The usual suspects are oversized images, auto-playing background videos, too many fonts, and
            a pile of third-party scripts like chat widgets, pop-up tools and tracking code you no
            longer use. Have a tidy-up. Every script you remove makes your site a little lighter.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Testing</div>
          <h2 className="sec-title">How to <span className="text-span-71">test your site</span></h2>
          <ul className="post-list">
            <li>
              <strong>Use your own phone, and borrow someone else&apos;s.</strong> Try an older,
              smaller phone too, not just the latest model. Not everyone has a big screen.
            </li>
            <li>
              <strong>Try it on mobile data.</strong> Turn off Wi-Fi and see how long your homepage
              takes to load.
            </li>
            <li>
              <strong>Run Lighthouse in Chrome.</strong> Right-click your page, choose Inspect, open
              the Lighthouse tab and pick Mobile. It flags slow loading, tiny tap targets and text
              that&apos;s too small.
            </li>
            <li>
              <strong>Watch someone else use it.</strong> Hand your phone to a friend, give them a task
              (&quot;book a consultation&quot; or &quot;find our opening hours&quot;), and stay quiet.
              Don&apos;t help! Where they hesitate is where your site needs work.
            </li>
          </ul>
          <p className="sec-intro">
            That last one is basically user testing, which is a core part of UX design. It&apos;s the
            most useful ten minutes you&apos;ll spend on your website this month.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Checklist</div>
          <h2 className="sec-title">A quick <span className="text-span-71">mobile checklist</span></h2>
          <ol className="post-list">
            <li>Can I complete my main action one-handed, with just my thumb?</li>
            <li>Is my phone number tappable?</li>
            <li>Is there a clear button to contact or book, without opening the menu?</li>
            <li>Does the homepage load quickly on mobile data?</li>
            <li>Can I read everything without zooming in?</li>
            <li>Are there any pop-ups getting in the way?</li>
            <li>Does everything work with a tap, not a hover?</li>
          </ol>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Wrapping up</div>
          <h2 className="sec-title">Design for the thumb, <span className="text-span-71">not the desk</span></h2>
          <p className="sec-intro">
            You probably edit your website on a big screen, sitting at a desk. Your customers probably
            visit it on a small one, while doing three other things. Design for them, not for you, and
            your enquiries will thank you for it.
          </p>
          <p className="sec-intro">
            If the thumb test didn&apos;t go so well, I can help. I design mobile-first, which means I
            start with the phone and build up from there, so your website works beautifully wherever
            people find you.{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free chat →
            </a>
          </p>
        </div>
      </section>

      <TipsOutro sub="Reading about mobile design is one thing. Having a site that works beautifully on every phone is another. That's what I'm here for." />
    </>
  );
}
