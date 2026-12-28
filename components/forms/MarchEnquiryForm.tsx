"use client";

/* =============================================================================
   COMPONENT: MarchEnquiryForm  (/march-website-offer)
   The offer enquiry form. Reuses the site's form styling, honeypot + Turnstile
   spam protection and the /api/contact route (Resend), tagged source:
   "march-offer" so the route emails hello@ with a clear subject. On success it
   fires a single Vercel Analytics `generate_lead` event (no personal data) and
   sends the visitor to the thank-you page. Typed values are kept if sending
   fails (the form only resets on success).
   ============================================================================= */

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import { Turnstile } from "@marsidev/react-turnstile";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Status = "idle" | "submitting" | "error";

export function MarchEnquiryForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const tokenRef = useRef<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    // Honeypot: bots fill this hidden field. Silently "succeed" without sending.
    if (payload.company) {
      router.push("/march-website-offer/thanks");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source: "march-offer", turnstileToken: tokenRef.current }),
      });
      if (!res.ok) throw new Error("Request failed");
      // One lead event, no personal data, only after a successful send.
      track("generate_lead", { source: "march-offer" });
      router.push("/march-website-offer/thanks");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mo-form w-form">
      <form name="march-enquiry" className="form-2" onSubmit={handleSubmit} noValidate>
        <div className="form-field-1">
          <label htmlFor="mo-name" className="form-label-1">
            Your name <span className="form-req">*</span>
          </label>
          <input className="form-input w-input" maxLength={200} name="name" id="mo-name" type="text" autoComplete="name" required />
        </div>
        <div className="form-field-1">
          <label htmlFor="mo-email" className="form-label-1">
            Email <span className="form-req">*</span>
          </label>
          <input className="form-input w-input" maxLength={200} name="email" id="mo-email" type="email" autoComplete="email" placeholder="you@yourbusiness.co.uk" required />
        </div>
        <div className="form-field-1">
          <label htmlFor="mo-business" className="form-label-1">
            Business name <span className="form-req">*</span>
          </label>
          <input className="form-input w-input" maxLength={200} name="business" id="mo-business" type="text" autoComplete="organization" required />
        </div>
        <div className="form-field-1">
          <label htmlFor="mo-website" className="form-label-1">
            Current website <span className="form-opt">(optional)</span>
          </label>
          <input className="form-input w-input" maxLength={200} name="website" id="mo-website" type="text" inputMode="url" placeholder="https://…" />
        </div>
        <div className="form-field-full">
          <label htmlFor="mo-message" className="form-label-1">
            What do you need? <span className="form-req">*</span>
          </label>
          <textarea className="form-textarea-1 w-input" maxLength={5000} name="message" id="mo-message" placeholder="A sentence or two about your business and what you want the website to do." required />
        </div>

        {/* Honeypot - hidden from real users, catches bots. */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

        {TURNSTILE_SITE_KEY && (
          <div className="form-field-full">
            <Turnstile siteKey={TURNSTILE_SITE_KEY} onSuccess={(t) => (tokenRef.current = t)} />
          </div>
        )}

        {status === "error" && (
          <div className="w-form-fail mo-form-fail" role="alert" style={{ display: "block" }}>
            <div>Sorry, that didn&apos;t send. Please try again, or email hello@jorvikweb.dev and I&apos;ll sort it.</div>
          </div>
        )}

        <input
          type="submit"
          className="btn-primary mo-form-submit"
          value={status === "submitting" ? "Sending…" : "Ask about a March place →"}
          disabled={status === "submitting"}
        />
        <p className="mo-form-note">
          I&apos;ll only use your details to reply to your enquiry. See my{" "}
          <a href="/legal/privacy-policy" className="link-6">privacy policy</a>.
        </p>
      </form>
    </div>
  );
}
