/* =============================================================================
   PAGE: Why nobody finishes your contact form
         (route: /blog/contact-form-best-practices)
   Tips & Tricks article. Shared article styling + <TipsOutro />.
   Main keyword: contact form best practices.
   ============================================================================= */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { TipsOutro } from "@/components/sections/tips/TipsOutro";

const CALENDLY = "https://calendly.com/hannah-jwd/30min";

export const metadata = pageMetadata({
  title: "Contact Form Best Practices: Get More Enquiries From Your Website",
  description:
    "Getting visitors but no enquiries? Your contact form could be the problem. 12 contact form best practices to help small businesses get more leads.",
  path: "/blog/contact-form-best-practices",
});

export default function ContactFormBestPracticesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tips & Tricks", path: "/tips-tricks" },
          { name: "Why nobody finishes your contact form", path: "/blog/contact-form-best-practices" },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          type: "BlogPosting",
          headline: "Contact Form Best Practices: Get More Enquiries From Your Website",
          description:
            "Getting visitors but no enquiries? Your contact form could be the problem. 12 contact form best practices to help small businesses get more leads.",
          path: "/blog/contact-form-best-practices",
          image: "/images/JWD---Tips.svg",
          datePublished: "2026-11-29",
        })}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Tips &amp; Tricks · Business</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Why nobody</span>
            <span className="tt-hw tt-hw-g">finishes your</span>
            <span className="tt-hw tt-hw-t">contact form</span>
          </h1>
          <p className="tt-hero-sub">
            People found you, liked you, and clicked &quot;Contact&quot;... then gave up halfway
            through your form. Here&apos;s how to stop losing enquiries at the very last step.
          </p>
          <div className="tt-hero-visual">
            <img
              src="/images/JWD---Tips.svg"
              alt="Illustration representing a website contact form"
              className="tt-computer"
            />
          </div>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="tt-wrap-copy">
          <div className="tt-sec-inner">
            <div className="tt-coming">
              <div className="tt-eyebrow-lg">This close to becoming a customer</div>
              <h2 className="blog-title">
                12 contact form best practices to <span className="text-span-71">win back lost enquiries</span>
              </h2>
              <div className="blog-sub-text">
                Your contact form might be the most important part of your website that you&apos;ve
                never really thought about. Think about the journey someone has been on to reach it.
                They searched Google, found you, read about your services, looked at your photos, maybe
                checked your reviews, and decided they like the look of you. Then they clicked &quot;Get
                in touch&quot;. They are this close to becoming a customer.
                <br />
                <br />
                And then they meet a form with 14 fields, a compulsory &quot;Company size&quot;
                dropdown, a box asking for their budget before they know your prices, and a CAPTCHA
                asking them to find every single traffic light. So they close the tab. And you never
                even know they were there.
                <br />
                <br />
                If your website gets visitors but not many enquiries, your contact form is one of the
                first places I&apos;d look. The good news is that forms are one of the easiest things
                on a website to improve. Here are twelve contact form best practices to help you get
                more enquiries from the visitors you already have.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Why it matters</div>
          <h2 className="sec-title">Why forms <span className="text-span-71">matter so much</span></h2>
          <p className="sec-intro">
            Most marketing effort goes into getting people to your website: SEO, social media, ads,
            networking. But all of that is wasted if people fall at the final hurdle. A small
            improvement to your form can mean more enquiries without a single extra visitor.
          </p>
          <p className="sec-intro">
            Forms are also where frustration peaks. People are giving you their time and their personal
            details, often on a phone, often in a hurry. Every bit of friction, every unclear question
            or fiddly field, is a reason to stop.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Part 1</div>
          <h2 className="sec-title">Ask <span className="text-span-71">for less</span></h2>
          <h3 className="tip-h3">1. Cut every field you don&apos;t really need</h3>
          <p className="sec-intro">
            Every extra field is another reason to give up. For a first enquiry, you usually only need
            three things: name, email, and &quot;How can I help?&quot;. Everything else, like budget,
            timeline, company size or how they heard about you, can wait for the first conversation. Go
            through your form and ask of every single field: do I need this before I can reply? If the
            answer is no, cut it.
          </p>
          <h3 className="tip-h3">2. Only make essential fields required</h3>
          <p className="sec-intro">
            If most of your fields are required, mark the optional ones as &quot;(optional)&quot; rather
            than putting an asterisk on everything else. It&apos;s clearer, and it signals that
            you&apos;re not being nosy. If a field really is optional, ask yourself whether it needs to
            be there at all.
          </p>
          <h3 className="tip-h3">3. Think twice about the phone number</h3>
          <p className="sec-intro">
            Lots of people are uncomfortable giving a phone number to a business they haven&apos;t
            spoken to yet. They worry about sales calls. Unless you genuinely need to call them back,
            make it optional, or leave it out and ask in your reply.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Part 2</div>
          <h2 className="sec-title">Make it <span className="text-span-71">easy to fill in</span></h2>
          <h3 className="tip-h3">4. Use proper labels, not placeholder text</h3>
          <p className="sec-intro">
            Placeholder text is the grey hint inside a box, like &quot;Your name&quot;. It disappears
            the moment someone starts typing, so they forget what the box was for. It&apos;s also often
            too pale to read and isn&apos;t reliably read out by screen readers. Put a clear, visible
            label above each field instead. It&apos;s one of the checks in the{" "}
            <Link href="/blog/website-accessibility-checklist" className="link-6">
              10-point accessibility checklist
            </Link>
            .
          </p>
          <h3 className="tip-h3">5. Use one column</h3>
          <p className="sec-intro">
            Forms laid out in two or three columns look tidy, but people&apos;s eyes zigzag around them
            and fields get missed. A single column, top to bottom, is quicker to complete and works far
            better on phones.
          </p>
          <h3 className="tip-h3">6. Let browsers help</h3>
          <p className="sec-intro">
            Modern browsers can fill in names, emails and phone numbers automatically. Make sure your
            fields are set up properly (with the right field types and autocomplete settings) so that
            one tap fills in half the form. It&apos;s a small technical detail that saves your customers
            real effort.
          </p>
          <h3 className="tip-h3">7. Make it easy on a phone</h3>
          <p className="sec-intro">
            Use big input boxes, generous spacing, and the right keyboard for each field. Set your
            phone field to type=&quot;tel&quot; and your email field to type=&quot;email&quot; so phones
            show the right keypad. Make sure the send button is big and easy to tap. There&apos;s more
            on this in{" "}
            <Link href="/blog/mobile-friendly-website-tips" className="link-6">
              your website on a phone: the thumb test
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Part 3</div>
          <h2 className="sec-title">Handle problems <span className="text-span-71">kindly</span></h2>
          <h3 className="tip-h3">8. Write helpful error messages</h3>
          <p className="sec-intro">
            &quot;Error&quot; or &quot;Invalid field&quot; is frustrating and a little bit rude. Tell
            people exactly what went wrong and how to fix it: &quot;That email address is missing an
            @.&quot; Show the message right next to the field with the problem, not just at the top of
            the page, and don&apos;t rely on turning the box red. And please, never clear the whole form
            when there&apos;s an error. Having to retype a long message because of one missing character
            is the quickest way to lose someone forever.
          </p>
          <h3 className="tip-h3">9. Ditch the painful CAPTCHA</h3>
          <p className="sec-intro">
            Spam is annoying, but so is clicking on fire hydrants. Most form tools, including
            Webflow&apos;s, offer spam protection that works quietly in the background, like a hidden
            &quot;honeypot&quot; field or reCAPTCHA v3, blocking bots without making real people solve
            puzzles.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Part 4</div>
          <h2 className="sec-title">Build <span className="text-span-71">trust</span></h2>
          <h3 className="tip-h3">10. Change the button text</h3>
          <p className="sec-intro">
            &quot;Submit&quot; sounds like paperwork. Try something that describes what happens next:
            &quot;Send my message&quot;, &quot;Get my free quote&quot; or &quot;Book my call&quot;.
            It&apos;s a tiny change that makes the form feel friendlier and more purposeful.
          </p>
          <h3 className="tip-h3">11. Be clear about privacy</h3>
          <p className="sec-intro">
            People want to know what happens to their details. Add a short line near the button, such as
            &quot;I&apos;ll only use your details to reply to your enquiry&quot;, with a link to your
            privacy policy. If you want to add people to a newsletter, use a separate, unticked
            checkbox. Never sign people up automatically just because they asked a question.
          </p>
          <h3 className="tip-h3">12. Say what happens next</h3>
          <p className="sec-intro">
            After someone sends the form, don&apos;t just show a bare &quot;Thank you&quot;. Tell them
            what to expect: &quot;Thanks! I&apos;ll reply within one working day. Keep an eye on your
            inbox, and your spam folder, just in case.&quot; Even better, send an automatic confirmation
            email with a copy of their message. It reassures them it worked, builds trust, and cuts down
            on &quot;did you get my message?&quot; follow-ups.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Bonus</div>
          <h2 className="sec-title">Give people <span className="text-span-71">another way</span></h2>
          <p className="sec-intro">
            Not everyone likes forms. Some people would rather send a quick email, pick up the phone, or
            book a slot straight into your calendar. Offer a tappable email address and phone number
            alongside the form, and consider adding a booking link if you offer calls or consultations.
            Let people choose whatever feels comfortable to them.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Placement</div>
          <h2 className="sec-title">Where should <span className="text-span-71">your form go?</span></h2>
          <p className="sec-intro">
            A contact page is the obvious home, but it shouldn&apos;t be the only one. Think about adding
            a short form or a clear &quot;Get in touch&quot; button at the bottom of your service pages,
            and at the end of blog posts like this one. If someone has just read about exactly the
            service they need, don&apos;t make them hunt for a way to contact you.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">Measure it</div>
          <h2 className="sec-title">Know whether <span className="text-span-71">it&apos;s working</span></h2>
          <p className="sec-intro">
            Set up your analytics (like Google Analytics) to track form submissions as a conversion.
            Then you can see how many people visit your contact page and how many actually send the
            form. If lots of people visit but few submit, that&apos;s a sign the form itself needs work.
          </p>
        </div>
      </section>

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="eyebrow">Homework</div>
          <h2 className="sec-title">Test it yourself <span className="text-span-71">(yes, really)</span></h2>
          <p className="sec-intro">
            Here&apos;s your homework: fill in your own contact form, on your phone, right now. Did it
            work? Was it easy? Did the email actually arrive in your inbox? You&apos;d be amazed how many
            small business forms quietly stopped sending months ago, because of a changed email address,
            a full inbox or a settings update. Make testing your form a monthly habit. It takes two
            minutes and could save you a lost customer.
          </p>
          <h3 className="tip-h3">Your form checklist</h3>
          <ol className="post-list">
            <li>Three to five fields, maximum, for a first enquiry</li>
            <li>Visible labels above every field</li>
            <li>A single column</li>
            <li>Clear, friendly error messages that don&apos;t wipe the form</li>
            <li>No puzzle CAPTCHAs</li>
            <li>A button that says what happens next</li>
            <li>A short privacy note</li>
            <li>A thank-you message that sets expectations</li>
            <li>Other ways to get in touch</li>
            <li>Tested this month</li>
          </ol>
          <p className="sec-intro">
            If your website gets visitors but not enquiries, I&apos;m happy to take a look. A{" "}
            <Link href="/services/ux-snapshot" className="link-6">
              UX Snapshot
            </Link>{" "}
            from £195 gives you a prioritised list of the small changes to your forms and calls to
            action that make all the difference.{" "}
            <a target="_blank" rel="noopener noreferrer" href={CALENDLY} className="link-6">
              Book a free chat →
            </a>
          </p>
        </div>
      </section>

      <TipsOutro sub="Reading about forms is one thing. Having yours fixed so it actually brings in enquiries is another. That's what I'm here for." />
    </>
  );
}
