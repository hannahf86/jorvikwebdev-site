/* =============================================================================
   PAGE: 10 boring jobs you can hand to a robot this week
         (route: /blog/zapier-automations-for-small-business)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: small business automations / Zapier automations.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "10 Small Business Jobs You Can Automate With AI This Week | Jorvik Web Dev",
  description:
    "Ten boring small business jobs you can hand to Zapier and AI this week, from lead alerts to chasing invoices, each with a prompt to copy. Plain English, no jargon.",
  path: "/blog/zapier-automations-for-small-business",
});

/** A "Build me this Zap" prompt callout. The whole line is what you paste into
 *  your AI assistant, so the full link is shown and kept copyable. */
function ZapPrompt({ url }: { url: string }) {
  return (
    <p className="tip-prompt">
      <span className="tip-prompt-label">Copy this prompt:</span> Build me this Zap, read how here:{" "}
      <a href={url} target="_blank" rel="noopener noreferrer">
        {url.replace(/^https:\/\//, "")}
      </a>
    </p>
  );
}

export default function ZapierAutomationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          {
            name: "10 boring jobs you can hand to a robot this week",
            path: "/blog/zapier-automations-for-small-business",
          },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "10 Small Business Jobs You Can Automate With AI This Week",
          description:
            "Ten boring small business jobs you can hand to Zapier and AI this week, from lead alerts to chasing invoices, each with a prompt to copy. Plain English, no jargon.",
          path: "/blog/zapier-automations-for-small-business",
          image: "/images/automation-robot.webp",
          datePublished: "2026-12-14",
        })}
      />

      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">10 boring jobs</span>
            <span className="tt-hw tt-hw-g">you can hand to</span>
            <span className="tt-hw tt-hw-t">a robot this week</span>
          </h1>
          <p className="tt-hero-sub">
            Zapier emailed me this morning with 25 automations you can build just by asking an AI. I
            read all 25 so you don’t have to, and picked the ten that make the most sense for a small
            business, with a prompt to copy for each.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/automation-robot.webp"
              alt="Illustration of a friendly robot handling small business admin tasks"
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
              <div className="tt-eyebrow-lg">Hand it to the robot</div>
              <h2 className="blog-title">
                25 landed in my inbox. Here are the <span className="text-span-71">ten worth your time</span>
              </h2>
              <div className="blog-sub-text">
                Zapier sent me an email this morning with 25 automations you can build just by asking
                an AI. I read all 25 so you don’t have to.
                <br />
                <br />
                Some of them are brilliant. Some involve sending a monthly board summary to IT
                leadership, which you can safely skip unless you have an IT leadership team. Most small
                business owners I know <em>are</em> the IT leadership team. They’re also the
                receptionist and the person who remembers to buy milk.
                <br />
                <br />
                So I’ve picked the ten that make the most sense for a small business, with the prompt to
                copy for each one.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">01</div>
          <h2 className="sec-title">
            First, what’s a <span className="text-span-71">Zap?</span>
          </h2>
          <p className="sec-intro">
            Zapier connects apps that don’t normally talk to each other. A Zap is one of those
            connections: when something happens over here, do something over there. Someone fills in
            your contact form? Send me a text. Someone books a call? Add them to my contacts.
          </p>
          <p className="sec-intro">
            You used to build these by clicking through Zapier one step at a time. Perfectly doable, and
            also the kind of job that sits on your to-do list until it quietly becomes part of the
            furniture.
          </p>
          <p className="sec-intro">
            Now you can connect Zapier to Claude or ChatGPT and just ask. Add Zapier from your AI’s
            connectors (or ask it to connect Zapier for you), paste in a prompt, and the agent asks for
            whatever details it needs. It builds the Zap and runs a test before switching it on. You
            choose which apps it can get into, and it never sees your passwords.
          </p>
          <p className="sec-intro">
            Every idea below uses the same one-line prompt with a different link on the end. You copy
            it, paste it, answer a few questions, and off it goes.
          </p>
          <h3 className="tip-h3">One bit of grown-up advice before the fun starts</h3>
          <p className="sec-intro">
            A few of these use AI to write things for you. In every case, the AI drafts and you approve.
            Please keep it that way. A robot that replies to customers without you reading it first is
            how you end up on the local Facebook group for all the wrong reasons.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">02</div>
          <h2 className="sec-title">
            The ten <span className="text-span-71">worth building</span>
          </h2>

          <h3 className="tip-h3">1. Text yourself every new lead, with a reply ready to send</h3>
          <p className="sec-intro">
            When an enquiry lands on your website, you get a text with a short summary and a suggested
            reply. To be clear, <em>you</em> get the text, not the lead. Nobody wants a robot texting
            them two seconds after they press submit.
          </p>
          <p className="sec-intro">
            The first business to reply often gets the job, and that’s tricky when you’re up a ladder or
            halfway through someone’s highlights. This lets you reply from wherever you are, with most
            of the typing already done.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/sms-lead-alert" />

          <h3 className="tip-h3">2. Draft a reply to every new Google review</h3>
          <p className="sec-intro">
            Replying to Google reviews tells customers you’re paying attention, and it helps your local
            search presence too. It’s also very easy to forget. This one spots each new review, drafts a
            reply and sends it to you for approval.
          </p>
          <p className="sec-intro">
            Do read the draft properly, especially for the one-star review from the man who was furious
            you were closed on Christmas Day.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/google-review-reply-draft" />

          <h3 className="tip-h3">3. Nudge customers about unpaid invoices</h3>
          <p className="sec-intro">
            Chasing money is nobody’s favourite job. This sends a polite reminder once an invoice in
            QuickBooks passes its due date, then texts you if it’s still unpaid, so you know when it’s
            time to pick up the phone.
          </p>
          <p className="sec-intro">
            The robot does the awkward first nudge and you only step in when you need to. If you use Xero
            rather than QuickBooks, tell your agent and ask it to adapt the Zap.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/unpaid-invoice-nudge" />

          <h3 className="tip-h3">4. Turn every booked call into a contact and a deal</h3>
          <p className="sec-intro">
            Someone books a call through Calendly and they’re added to Pipedrive as a contact, with a
            deal opened ready for you to track. No more copying names out of calendar invites at ten
            o’clock at night.
          </p>
          <p className="sec-intro">Use a different CRM? Ask your agent to swap it in.</p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/create-crm-lead-and-open-deal-from-booking" />

          <h3 className="tip-h3">5. Text anyone who requests a quote, straight away</h3>
          <p className="sec-intro">
            When someone asks for a quote, they get a text right away letting them know you’ve got their
            request. It’s a small thing, but it stops them wandering off to ask your competitor while
            they wait. This one uses Quo, a business phone system, to send the message.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/send-sms-for-new-online-quote-to-requester" />
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">02, continued</div>
          <h2 className="sec-title">
            The second <span className="text-span-71">five</span>
          </h2>

          <h3 className="tip-h3">6. Turn order confirmation emails into a tidy spreadsheet</h3>
          <p className="sec-intro">
            If your orders arrive as emails, this copies the details into a Google Sheet, one neat row
            per order, and skips any duplicates. Very handy if you sell in more than one place and your
            inbox currently doubles as your order book.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/create-formatted-order-rows-from-incoming-order-emails" />

          <h3 className="tip-h3">7. File emailed PDFs into the right Drive folder</h3>
          <p className="sec-intro">
            Receipts and supplier invoices: if they arrive as PDF attachments in Gmail, this saves them
            into named folders in Google Drive automatically. The original is set up for staff
            documents, but it works just as well for anything you’re sick of downloading and dragging.
          </p>
          <p className="sec-intro">Your accountant will be thrilled. January you will be thrilled.</p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/save-incoming-staff-pdfs-into-named-drive-folders" />

          <h3 className="tip-h3">8. Get an email when stock runs low</h3>
          <p className="sec-intro">
            If you track stock in a Google Sheet, this emails you when something drops below a level you
            choose. It doesn’t touch the sheet, it just keeps an eye on it. The original emails “team
            leaders”, but if the team leader is you, that’s fine too.
          </p>
          <p className="sec-intro">
            Fewer “sorry, we’ve sold out” messages, and fewer late-night discoveries that you’ve run out
            of the one thing everyone wants.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/send-low-stock-email-alerts-to-team-leaders" />

          <h3 className="tip-h3">9. Know whenever someone tags you on Instagram</h3>
          <p className="sec-intro">
            When a customer tags your business in a post, that’s free marketing, and it’s worth a
            thank-you and maybe a repost. This one sends every tagged post to Slack. Most small
            businesses don’t use Slack, so ask your agent to send them to your email instead.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/notify-team-of-new-tagged-instagram-post-immediately-to-channel" />

          <h3 className="tip-h3">10. Get told when one of your Zaps breaks</h3>
          <p className="sec-intro">
            Once you’ve built a few of these, you’ll stop thinking about them, which is the whole point.
            It also means you won’t notice if one stops working. Apps change and logins expire, usually
            without telling anyone.
          </p>
          <p className="sec-intro">
            This Zap watches your other Zaps and tells you when one fails. A robot to keep an eye on the
            robots. Like number 9, it posts to Slack by default, so ask for email if that suits you
            better.
          </p>
          <ZapPrompt url="https://github.com/zapier/awesome-zaps/tree/main/zaps/send-real-time-integration-failure-alerts-to-data-channel" />
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">03</div>
          <h2 className="sec-title">
            Before you build all ten <span className="text-span-71">on a Sunday night</span>
          </h2>
          <h3 className="tip-h3">Start with one</h3>
          <p className="sec-intro">
            Pick whichever job annoys you most and automate that. Live with it for a week before adding
            another.
          </p>
          <h3 className="tip-h3">Check your Zapier plan</h3>
          <p className="sec-intro">
            Some of these have several steps and use more than one app, so have a look at what your plan
            includes before you get attached.
          </p>
          <h3 className="tip-h3">Check the text messages work for you</h3>
          <p className="sec-intro">
            A few of these send texts, and the apps behind them are American. Make sure they work with
            UK numbers in your account before you rely on them.
          </p>
          <h3 className="tip-h3">Fix the process first</h3>
          <p className="sec-intro">
            Automation makes a good process faster and a messy one faster too. If you don’t know where
            your invoices go now, a robot won’t either.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Over to you</div>
          <h2 className="sec-title">
            The bit where I <span className="text-span-71">offer to help</span>
          </h2>
          <p className="sec-intro">
            If you like the idea but the thought of connecting apps makes you want to lie down, that’s
            what I’m here for. I can help you work out which jobs are worth automating and make sure your
            website enquiry forms feed into the right places. It’s part of the{" "}
            <Link href="/automation" className="link-6">
              automation and integrations
            </Link>{" "}
            work I do for small businesses.
          </p>
          <p className="sec-intro">
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free chat →
            </a>{" "}
            and bring your most boring job with you.
          </p>
        </div>
      </section>

      <TipsOutro sub="Reading about automation is one thing. Having your boring jobs quietly handled while you get on with the work is another. That's what I'm here for." />
    </>
  );
}
