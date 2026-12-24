/* =============================================================================
   PAGE: Do you need an app, or just a better website?
         (route: /blog/app-vs-website-small-business)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: app vs website for small business.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "App vs Website for Small Business: Which Do You Actually Need?",
  description:
    "Thinking about an app for your small business? Compare apps, websites and progressive web apps (PWAs) in plain English before you spend a penny.",
  path: "/blog/app-vs-website-small-business",
});

export default function AppVsWebsitePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          { name: "Do you need an app, or just a better website?", path: "/blog/app-vs-website-small-business" },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "App vs Website for Small Business: Which Do You Actually Need?",
          description:
            "Thinking about an app for your small business? Compare apps, websites and progressive web apps (PWAs) in plain English before you spend a penny.",
          path: "/blog/app-vs-website-small-business",
          image: "/images/JWD---Computer.webp",
          datePublished: "2026-11-29",
        })}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Do you need</span>
            <span className="tt-hw tt-hw-g">an app, or just</span>
            <span className="tt-hw tt-hw-t">a better website?</span>
          </h1>
          <p className="tt-hero-sub">
            &quot;We should have an app!&quot; Maybe. But maybe you need a better website, or a clever
            in-between called a PWA. Here&apos;s how to tell, from someone who builds all three.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Computer.webp"
              alt="Illustration representing the choice between an app and a website for a small business"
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
              <div className="tt-eyebrow-lg">Sometimes yes, often no</div>
              <h2 className="blog-title">
                App vs website for small business: <span className="text-span-71">let&apos;s work out what you actually need</span>
              </h2>
              <div className="blog-sub-text">
                At some point, almost every small business owner has the thought: should we have an app?
                Maybe a competitor has just launched one. Maybe a customer asked if you had one. Maybe
                you&apos;ve got a brilliant idea for something customers could use every day. Or maybe it
                just feels like the natural next step for a growing business.
                <br />
                <br />
                As someone who designs and builds both websites and apps, here&apos;s my honest answer:
                sometimes yes, often no, and there&apos;s a third option that most people have never
                heard of. An app can be a fantastic investment. It can also be an expensive thing that
                sits on twelve people&apos;s phones and never gets opened. So let&apos;s work out which
                one you actually need, before you spend any money.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Definitions</div>
          <h2 className="sec-title">First, what are <span className="text-span-71">we comparing?</span></h2>
          <h3 className="tip-h3">A website</h3>
          <p className="sec-intro">
            This is what you visit in a browser like Chrome or Safari. Anyone can find it on Google,
            open it on any device, and use it straight away. Nothing to download.
          </p>
          <h3 className="tip-h3">A native app</h3>
          <p className="sec-intro">
            This is what you download from the Apple App Store or Google Play. It lives on your phone
            with its own icon, and it can use the phone&apos;s features, like the camera, GPS and
            notifications, very fully. It&apos;s usually built separately for iPhone and Android, or
            with a tool that covers both.
          </p>
          <h3 className="tip-h3">A progressive web app (PWA)</h3>
          <p className="sec-intro">
            This is a website that behaves like an app. You visit it in a browser like any website, but
            you can also add it to your home screen, where it gets its own icon and opens full screen.
            It can send notifications and work partly offline. It&apos;s the in-between option, and for
            small businesses it&apos;s often the sweet spot.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">At a glance</div>
          <h2 className="sec-title">App vs website for small business: <span className="text-span-71">the quick comparison</span></h2>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Website</th>
                  <th scope="col">Progressive web app (PWA)</th>
                  <th scope="col">Native app</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Found on Google</th>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>No (app stores only)</td>
                </tr>
                <tr>
                  <th scope="row">Needs downloading</th>
                  <td>No</td>
                  <td>Optional (&quot;Add to Home Screen&quot;)</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">Works offline</th>
                  <td>No</td>
                  <td>Partly</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">Push notifications</th>
                  <td>No</td>
                  <td>Yes, on most modern phones</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">One build for every device</th>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Often not</td>
                </tr>
                <tr>
                  <th scope="row">Updates</th>
                  <td>Instant</td>
                  <td>Instant</td>
                  <td>Through app store review</td>
                </tr>
                <tr>
                  <th scope="row">Relative cost</th>
                  <td>£</td>
                  <td>££</td>
                  <td>£££</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Most of the time</div>
          <h2 className="sec-title">When a website <span className="text-span-71">is all you need</span></h2>
          <p className="sec-intro">
            For most small businesses, including cafes, trades, salons, consultants, coaches,
            therapists and independent shops, a good website does everything an app would, and quite a
            lot more. Think about how new customers find you. They search Google, tap a link on
            Instagram, see you on a map, or type in your name after a friend recommends you. A website
            catches every one of those people. An app catches nobody until they&apos;ve already decided
            to download it.
          </p>
          <p className="sec-intro">
            And downloading is a big ask. Most people&apos;s phones are already full of apps they rarely
            open. They&apos;ll happily download an app for their bank or their favourite supermarket, but
            very few will download one for a business they use a few times a year.
          </p>
          <p className="sec-intro">
            If your goals are things like &quot;more enquiries&quot;, &quot;more bookings&quot; or
            &quot;more sales&quot;, put your money into your website first. Make it fast, easy to use on
            a phone, easy to book or buy from, and easy to find on Google. That will almost always bring
            a better return than an app, and a{" "}
            <Link href="/blog/mobile-friendly-website-tips" className="link-6">
              mobile friendly website
            </Link>{" "}
            is where that return starts.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Sometimes</div>
          <h2 className="sec-title">When a native app <span className="text-span-71">might make sense</span></h2>
          <p className="sec-intro">
            A native app starts to earn its keep when one or more of these is true:
          </p>
          <ul className="post-list">
            <li>
              <strong>Customers use it often.</strong> Daily or weekly, not once a year. Think gym class
              bookings, loyalty stamps, ordering from the same coffee shop every morning, or tracking a
              habit.
            </li>
            <li>
              <strong>It needs deep access to the phone.</strong> Things like heavy camera use,
              Bluetooth devices, precise background location, or working fully offline for long periods.
            </li>
            <li>
              <strong>It IS the product.</strong> If the app is what you sell, like a learning tool, a
              game or a habit tracker, then yes, you need an app (or at least a PWA).
            </li>
            <li>
              <strong>Being in the app stores matters.</strong> For some products, being discoverable in
              the App Store or Google Play is part of the plan.
            </li>
          </ul>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The small print</div>
          <h2 className="sec-title">The hidden costs <span className="text-span-71">of native apps</span></h2>
          <p className="sec-intro">
            Building the app is only the beginning. Before you commit, be realistic about what comes
            after:
          </p>
          <ul className="post-list">
            <li>
              <strong>Developer accounts.</strong> Apple and Google both charge fees to publish in their
              stores.
            </li>
            <li>
              <strong>App store review.</strong> Every update has to be approved, which can slow down
              fixes.
            </li>
            <li>
              <strong>Constant updates.</strong> Apple and Google release new versions of their
              operating systems every year, and apps often need updating to keep working well.
            </li>
            <li>
              <strong>Two platforms.</strong> Unless it&apos;s built with a cross-platform tool, you may
              be maintaining an iPhone version and an Android version.
            </li>
            <li>
              <strong>Persuading people to download it.</strong> This is the cost people forget. An app
              nobody installs is worth nothing, so you&apos;ll need to market it.
            </li>
          </ul>
          <p className="sec-intro">
            None of that means an app is a bad idea. It just means it should be a deliberate decision,
            not a reflex.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">The sweet spot</div>
          <h2 className="sec-title">The clever in-between: <span className="text-span-71">progressive web apps</span></h2>
          <p className="sec-intro">
            I love PWAs, because they solve a problem lots of small businesses have: wanting app-like
            features for regular customers, without the cost and hassle of a full native app. A PWA is
            built with web technology, so it works on any device from one build. People can find it on
            Google, share a link to it, and use it straight away in their browser. Regular users can add
            it to their home screen, where it looks and feels like an app: its own icon, full screen,
            quick to load. Once it&apos;s on the home screen, it can send push notifications on most
            modern phones, including iPhones. It can also save some content so it works on a dodgy
            connection. And because it&apos;s a website underneath, updates happen instantly. No app
            store review, no waiting.
          </p>
          <p className="sec-intro">PWAs work brilliantly for things like:</p>
          <ul className="post-list">
            <li>Booking systems for classes, appointments or sessions</li>
            <li>Client portals where customers can see their projects, invoices or documents</li>
            <li>Loyalty schemes and digital stamp cards</li>
            <li>Simple ordering for takeaways and coffee shops</li>
            <li>Member areas for clubs, courses and communities</li>
          </ul>
          <p className="sec-intro">
            They do have some limits. A PWA can&apos;t do absolutely everything a native app can, and
            some phone features are more limited, particularly on iPhones. They aren&apos;t listed in the
            app stores by default either. But for many small business ideas, those limits simply
            don&apos;t matter.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Before you build</div>
          <h2 className="sec-title">Five questions to ask <span className="text-span-71">before you build anything</span></h2>
          <ol className="post-list">
            <li>
              <strong>What problem will it solve?</strong> &quot;Having an app&quot; isn&apos;t a goal.
              &quot;Letting regular customers rebook in ten seconds&quot; is. Start with the problem.
            </li>
            <li>
              <strong>How often will people use it?</strong> If it&apos;s less than once a month, most
              people won&apos;t bother downloading it.
            </li>
            <li>
              <strong>Does it need phone hardware or full offline use?</strong> If not, a website or PWA
              can probably do the job.
            </li>
            <li>
              <strong>Who will look after it?</strong> Websites and apps both need ongoing updates and
              care. Budget for that from day one, not just the build.
            </li>
            <li>
              <strong>Could your website already do this?</strong> Often a good booking tool, an online
              shop or a members&apos; area does exactly what you need for a fraction of the price.
            </li>
          </ol>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">A path</div>
          <h2 className="sec-title">A sensible <span className="text-span-71">way to grow</span></h2>
          <p className="sec-intro">
            You don&apos;t have to decide everything at once. A path I often recommend:
          </p>
          <ol className="post-list">
            <li>
              <strong>Start with a great website.</strong> Get found, build trust, and make it easy to
              enquire, book or buy.
            </li>
            <li>
              <strong>Add app-like features as a PWA</strong> when you have regular customers who&apos;d
              benefit, like bookings, a portal or loyalty.
            </li>
            <li>
              <strong>Go native if and when</strong> you&apos;ve proved people use it often, and you need
              features only a native app can offer.
            </li>
          </ol>
          <p className="sec-intro">
            Each step builds on the last, and you only spend more when you have evidence it&apos;s worth
            it.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Wrapping up</div>
          <h2 className="sec-title">Start with the user, <span className="text-span-71">not the tech</span></h2>
          <p className="sec-intro">
            The best choice isn&apos;t the shiniest one. It&apos;s the one your customers will actually
            use. This is the heart of UX design: start with what people need to do, then pick the
            simplest tool that does it well. Often, that&apos;s a better website. Sometimes, it&apos;s a
            PWA. Occasionally, it really is an app.
          </p>
          <p className="sec-intro">
            I design and build all three, so I&apos;ve got no reason to push you one way or the other.
            You can see some of the{" "}
            <Link href="/app-development" className="link-6">
              apps I&apos;ve built
            </Link>{" "}
            if you&apos;re curious. If you&apos;re weighing it up, let&apos;s talk it through over a
            cuppa, virtual or real, and work out what makes sense for your business and your budget.{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free chat →
            </a>
          </p>
        </div>
      </section>

      <TipsOutro sub="Weighing up an app or a website? Let's work out the simplest thing that does the job, before you spend a penny. That's what I'm here for." />
    </>
  );
}
