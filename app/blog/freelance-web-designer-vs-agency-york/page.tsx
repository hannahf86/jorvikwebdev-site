/* =============================================================================
   PAGE: Freelance web designer vs agency in York
         (route: /blog/freelance-web-designer-vs-agency-york)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: freelance web designer york / web development company in york.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Freelance Web Designer vs Agency in York: Which Do You Need?",
  description:
    "Freelancer or agency for your York website? An honest look at the difference in cost, contact, risk and capacity.",
  path: "/blog/freelance-web-designer-vs-agency-york",
});

const FAQS = [
  {
    q: "What is the difference between a freelance web designer and an agency?",
    a: "A freelancer is one person: you talk to them, they design the site, and often they build it too. An agency is a team, usually with an account or project manager as your contact and designers and developers behind them. There is a blurry middle where some agencies are one person and some freelancers call themselves a studio, so always ask who will actually do the work.",
  },
  {
    q: "Is a freelancer cheaper than an agency for a website?",
    a: "Usually, yes. Across the UK a freelancer often charges £1,500 to £3,000 for a five-page site and an agency £3,000 to £5,000, because an agency has salaries, an office and project managers to pay for. My own packages are lower again, from £495, because it is just me and the scope is clear. Compare what is included as well as the total.",
  },
  {
    q: "Is hiring a freelance web designer riskier than an agency?",
    a: "It can be, and it is fair to ask: if one person is ill or busy, there is no colleague at the next desk. But agencies carry risks too, such as the person who impressed you not being the one building your site. Protect yourself either way: get the scope in writing, keep the domain in your name, make sure you own the site, ask for training, and check their work and reviews.",
  },
  {
    q: "When should I choose an agency over a freelancer?",
    a: "An agency makes more sense when you need a website, branding, photography, video and an ad campaign all at once, when several people need formal sign-off at each stage, when you need someone available around the clock, when the project is big enough that one person would hold it up, or when procurement expects a larger supplier.",
  },
  {
    q: "When is a freelance web designer the better fit?",
    a: "A freelancer suits a small business, sole trader or charity with a sensible budget that wants to explain the business once, to one person, be able to pick up the phone to whoever built the site, learn to run it themselves, and get a clear, well-made website without a six-month project attached.",
  },
];

export default function FreelanceVsAgencyYorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "Freelance web designer vs agency in York",
            path: "/blog/freelance-web-designer-vs-agency-york",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Freelance Web Designer vs Agency in York: Which Do You Need?",
          description:
            "Freelancer or agency for your York website? An honest look at the difference in cost, contact, risk and capacity.",
          path: "/blog/freelance-web-designer-vs-agency-york",
          image: "/images/web-design-york-illustration.webp",
          datePublished: "2026-12-21",
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Freelance web designer</span>
            <span className="tt-hw tt-hw-g">vs agency</span>
            <span className="tt-hw tt-hw-t">in York</span>
          </h1>
          <p className="tt-hero-sub">
            From the outside, a one-person studio and a full agency can look the same. What happens after
            you get in touch, and what you pay, can be very different.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/web-design-york-illustration.webp"
              alt="Illustration representing web design in York"
              sizes="(max-width: 3843px) 100vw, 3843px"
              srcSet="/images/web-design-york-illustration-p-500.webp 500w, /images/web-design-york-illustration-p-800.webp 800w, /images/web-design-york-illustration-p-1080.webp 1080w, /images/web-design-york-illustration-p-1600.webp 1600w, /images/web-design-york-illustration-p-2000.webp 2000w, /images/web-design-york-illustration-p-2600.webp 2600w, /images/web-design-york-illustration-p-3200.webp 3200w, /images/web-design-york-illustration.webp 3843w"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">Telling us apart</div>
              <h2 className="blog-title">
                A team, or <span className="text-span-71">one person?</span>
              </h2>
              <div className="blog-sub-text">
                Search for a web development company in York and you&apos;ll get a mix of agencies,
                studios and people like me, working on their own. From the outside we can be hard to tell
                apart. We all have a nice website and we all say we&apos;re friendly.
                <br />
                <br />
                What happens after you get in touch can be very different, though, and so can the bill.
                I&apos;m a freelancer, so I have an obvious interest here. I&apos;ve tried to be fair, and
                there&apos;s a section below on when I think you should go with an agency instead.
                <br />
                <br />
                <strong>The short answer:</strong> a freelancer usually suits a small business that needs
                a good website, a sensible price and one person to talk to. An agency makes more sense for
                a big project, a tight deadline with lots going on, or work that needs several specialists
                at once.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">The difference</div>
          <h2 className="sec-title">
            What&apos;s the <span className="text-span-71">difference?</span>
          </h2>
          <p className="sec-intro">
            A freelancer is one person. You talk to them, they design the site, and often they build it
            too. Some bring in other freelancers for things like photography or copywriting.
          </p>
          <p className="sec-intro">
            An agency is a team. You&apos;ll usually have an account manager or project manager as your
            contact, with designers, developers and perhaps marketing people working behind them.
          </p>
          <p className="sec-intro">
            There&apos;s a blurry bit in the middle. Some &quot;agencies&quot; are one person with a few
            trusted contacts, and some freelancers call themselves a studio. There&apos;s nothing wrong
            with that, but it&apos;s worth asking who will actually be doing the work.
          </p>
          <p className="sec-intro">
            I design and build every site myself. There&apos;s no handover from a designer to a developer,
            so nothing gets lost between the two.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Side by side</div>
          <h2 className="sec-title">
            What do you get <span className="text-span-71">with each?</span>
          </h2>
          <div className="tip-table-wrap">
            <table className="tip-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Freelancer</th>
                  <th scope="col">Agency</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Who you talk to</th>
                  <td>The person doing the work</td>
                  <td>Usually an account or project manager</td>
                </tr>
                <tr>
                  <th scope="row">Skills</th>
                  <td>Strong in some areas, may bring in help for others</td>
                  <td>A wider range under one roof</td>
                </tr>
                <tr>
                  <th scope="row">Capacity</th>
                  <td>A few projects at a time</td>
                  <td>Can put several people on one job</td>
                </tr>
                <tr>
                  <th scope="row">Small changes</th>
                  <td>Often a quick email</td>
                  <td>May go through a ticket or a queue</td>
                </tr>
                <tr>
                  <th scope="row">Cover for holidays and illness</th>
                  <td>Ask what the plan is</td>
                  <td>Someone else can usually step in</td>
                </tr>
                <tr>
                  <th scope="row">Typical price for 5 pages</th>
                  <td>£1,500 to £3,000</td>
                  <td>£3,000 to £5,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sec-intro">
            Every freelancer and agency is different, so use this as a starting point and ask the people
            you&apos;re speaking to how they work.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Cost</div>
          <h2 className="sec-title">
            Who&apos;s <span className="text-span-71">cheaper?</span>
          </h2>
          <p className="sec-intro">
            Usually the freelancer. The prices in that table are UK figures from{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://whito.co.uk/research/website-design-costs-uk/"
              className="link-6"
            >
              Whito&apos;s 2026 research
            </a>
            , and the agency range starts where the freelance one stops.
          </p>
          <p className="sec-intro">
            That isn&apos;t agencies being greedy. They have salaries, an office and project managers to
            pay for, and on a large project you need those people. On a five-page site for a dog groomer,
            you may be paying for a lot of meetings.
          </p>
          <p className="sec-intro">
            My own prices are lower than both.{" "}
            <Link href="/services/fasttrack" className="link-6">
              FastTrack
            </Link>{" "}
            is from £495 for up to 5 pages, and{" "}
            <Link href="/services/brochure" className="link-6">
              Brochure
            </Link>{" "}
            is from £795 for 8. I can do that because it&apos;s just me, the packages have a clear scope,
            and with FastTrack you provide the words and images. I&apos;ve explained what pushes prices up
            and down in{" "}
            <Link href="/blog/how-much-does-a-website-cost-in-york" className="link-6">
              how much does a website cost in York?
            </Link>
          </p>
          <p className="sec-intro">
            Whoever you speak to, compare what&apos;s included as well as the total. A higher quote with
            SEO, training and support in it could be better value than a low one without.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">The risk question</div>
          <h2 className="sec-title">
            Is a freelancer <span className="text-span-71">riskier?</span>
          </h2>
          <p className="sec-intro">
            It can be, and it&apos;s a fair thing to ask. If you hire one person and they&apos;re ill,
            busy or lose interest, there isn&apos;t a colleague at the next desk to pick it up.
          </p>
          <p className="sec-intro">
            Agencies carry risks too. The person who impressed you in the first meeting might not be the
            one building your site, staff move on, and a small client can end up at the back of the queue.
            You&apos;re just swapping one set of risks for another.
          </p>
          <p className="sec-intro">
            You can protect yourself in the same way with either:
          </p>
          <ol className="post-list">
            <li>
              <strong>Get the scope in writing.</strong> That means what&apos;s included, what it costs
              and when you&apos;ll pay.
            </li>
            <li>
              <strong>Keep the domain in your name.</strong> If everything goes wrong, you still have your
              web address.
            </li>
            <li>
              <strong>Make sure you own the site.</strong> Ask what you&apos;d be able to take with you if
              you left.
            </li>
            <li>
              <strong>Ask for training.</strong> If you can update your own site, you&apos;re not stuck
              when somebody&apos;s on holiday.
            </li>
            <li>
              <strong>Check their work and reviews.</strong> Look at live sites, and read what clients say
              on Google.
            </li>
            <li>
              <strong>Ask what happens if they&apos;re ill.</strong> A good answer matters more than a
              perfect one.
            </li>
          </ol>
          <p className="sec-intro">
            On my side, you get a plan before any work starts, terms in plain English, and a website
            that&apos;s yours. Bigger projects can be spread over 2 to 6 months, and FastTrack is split
            simply: half to book and half at launch. If you&apos;d like someone to look after the site once it&apos;s live, there are care
            plans from £25 a month, but you don&apos;t have to take one.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Choose an agency</div>
          <h2 className="sec-title">
            When should you <span className="text-span-71">choose an agency?</span>
          </h2>
          <p className="sec-intro">I&apos;d point you towards an agency if:</p>
          <ul className="post-list">
            <li>
              You need a website, branding, photography, video and an ad campaign all at the same time
            </li>
            <li>
              Several people in your organisation need to be involved, with formal sign-off at each stage
            </li>
            <li>You need somebody available around the clock</li>
            <li>The project is big enough that one person would hold it up</li>
            <li>You have to go through a procurement process that expects a larger supplier</li>
          </ul>
          <p className="sec-intro">
            York has some good ones. Talk to two or three, and ask to meet the people who&apos;d be
            working on your project.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Choose a freelancer</div>
          <h2 className="sec-title">
            When is a freelancer <span className="text-span-71">the better fit?</span>
          </h2>
          <p className="sec-intro">A freelancer is likely to suit you if:</p>
          <ul className="post-list">
            <li>You&apos;re a small business, sole trader or charity with a sensible budget</li>
            <li>You want to explain your business once, to one person</li>
            <li>You&apos;d like to be able to pick up the phone to whoever built the site</li>
            <li>You want to learn how to run the site yourself</li>
            <li>You need a clear, well-made website without a six-month project attached</li>
          </ul>
          <p className="sec-intro">
            If you need something more technical than a website, such as a client portal, a booking system
            or a custom dashboard, you don&apos;t automatically need a big company for that either. I{" "}
            <Link href="/app-development" className="link-6">
              design and build web apps
            </Link>{" "}
            too, including Lindon, which is for music teachers, and Mirian, my debt tracker. If your idea
            is too big for one person, I&apos;ll tell you.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Still weighing it up?</div>
          <h2 className="sec-title">
            Still weighing <span className="text-span-71">it up?</span>
          </h2>
          <p className="sec-intro">
            My guide on{" "}
            <Link href="/blog/how-to-find-a-web-designer-in-york" className="link-6">
              how to find a good web designer in York
            </Link>{" "}
            has a list of questions that work for freelancers and agencies. If you&apos;re not sure you
            need either of us, a{" "}
            <Link href="/blog/website-builder-vs-web-designer-york" className="link-6">
              website builder
            </Link>{" "}
            might be enough for now.
          </p>
          <p className="sec-intro">
            If you think a freelancer sounds right,{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              book a free 30-minute chat
            </a>
            . You&apos;ll be talking to me, and if you go ahead, you&apos;ll still be talking to me on
            launch day. There&apos;s more about what I do on my{" "}
            <Link href="/web-design-york" className="link-6">
              web design in York
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <TipsOutro sub="Not sure whether a freelancer or an agency is right for your York business? Book a free chat and I'll give you an honest steer, even if it's towards someone else." />
    </>
  );
}
