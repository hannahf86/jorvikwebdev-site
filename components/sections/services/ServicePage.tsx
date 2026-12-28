/* =============================================================================
   COMPONENT: ServicePage - shared layout for every /services/<slug> page.
   Renders a hero, the longer intro, optional "Is this for you?" / bespoke /
   "How it works" sections, a "What's included" feature grid, an optional
   "Better together" bundle, FAQs, one real review and a closing CTA, all from a
   ServicePackage (see lib/services.ts). Optional sections are skipped when a
   package doesn't define them.
   ============================================================================= */

import "@/styles/vendor/pages/service-sections.css";

import Link from "next/link";
import { SITE } from "@/lib/site";
import { getPackage, RELATED_SERVICES, SERVICE_DETAILS, type ServicePackage, type ServiceSection } from "@/lib/services";
import { ServiceIcon } from "@/components/sections/services/ServiceIcon";
import { BetterTogether } from "@/components/sections/services/BetterTogether";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd, faqJsonLd } from "@/lib/jsonLd";

function ctaSub(pkg: ServicePackage): string {
  if (pkg.closingText) return pkg.closingText;
  if (pkg.price === "Get in touch") {
    return "Tell me what you've got in mind and I'll scope it with you, no pressure and no jargon.";
  }
  let phrase: string;
  if (pkg.price.startsWith("From ")) {
    phrase = `starts ${pkg.price.toLowerCase()}`; // "starts from £495"
  } else if (pkg.priceNote === "paid monthly") {
    phrase = `is ${pkg.price} a month`;
  } else {
    phrase = `is ${pkg.price}${pkg.priceNote ? ` (${pkg.priceNote.toLowerCase()})` : ""}`;
  }
  return `${pkg.name} ${phrase}. Book a free chat and I'll talk you through whether it's the right fit.`;
}

/** A bespoke "extras" section (e.g. "What I look at", "What fits into an hour?"). */
function ExtraSection({ section }: { section: ServiceSection }) {
  return (
    <section className="blog-sec-02">
      <div className="wrap">
        <h2 className="sec-title">{section.heading}</h2>
        {section.body ? <p className="sec-intro">{section.body}</p> : null}
        {section.bullets?.length ? (
          <ul className="svc-bullet-list">
            {section.bullets.map((b) => (
              <li key={b.label ?? b.text}>
                {b.label ? <strong>{b.label}:</strong> : null} {b.text}
              </li>
            ))}
          </ul>
        ) : null}
        {section.note ? <p className="svc-note">{section.note}</p> : null}
      </div>
    </section>
  );
}

export function ServicePage({ pkg }: { pkg: ServicePackage }) {
  const related = (RELATED_SERVICES[pkg.slug] ?? [])
    .map((slug) => getPackage(slug))
    .filter((p): p is ServicePackage => Boolean(p));
  const price = pkg.price.match(/£([\d,]+)/)?.[1].replace(/,/g, "");
  const details = SERVICE_DETAILS[pkg.slug] ?? [];
  const extrasBefore = (pkg.extras ?? []).filter((s) => s.placement === "before");
  const extrasAfter = (pkg.extras ?? []).filter((s) => s.placement !== "before");
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pkg.name, path: `/services/${pkg.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: pkg.name,
          description: pkg.intro,
          path: `/services/${pkg.slug}`,
          serviceType: pkg.category,
          ...(price ? { price } : {}),
        })}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">{pkg.category} · Services</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">{pkg.name}</span>{" "}
            <span className="tt-hw tt-hw-g">{pkg.accent}</span>
          </h1>
          <p className="tt-hero-sub">{pkg.intro}</p>
          <div className="svc-hero-meta">
            <span className="svc-price">{pkg.price}</span>
            {pkg.priceNote ? <span className="svc-price-note">{pkg.priceNote}</span> : null}
            {pkg.popular ? <span className="svc-popular">Most popular</span> : null}
          </div>
          <div className="hero-actions">
            <a target="_blank" rel="noopener noreferrer" href={SITE.calendly} className="btn-primary">
              Book a free chat →
            </a>
            <Link href="/#services" className="btn-ghost">
              See all packages
            </Link>
          </div>
        </div>
      </section>

      {details.length ? (
        <section className="blog-sec-01">
          <div className="wrap">
            {details.map((p, i) => (
              <p className="sec-intro" key={i}>
                {p}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {pkg.forYou?.length ? (
        <section className="blog-sec-02">
          <div className="wrap">
            <div className="eyebrow">Is this for you?</div>
            <h2 className="sec-title">
              This is for you <span className="hl-green">if…</span>
            </h2>
            <ul className="svc-check-list">
              {pkg.forYou.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {pkg.forYouNote ? <p className="svc-note">{pkg.forYouNote}</p> : null}
          </div>
        </section>
      ) : null}

      {extrasBefore.map((s) => (
        <ExtraSection section={s} key={s.heading} />
      ))}

      <section className="sec-pain">
        <div className="wrap">
          <div className="eyebrow">What&apos;s included</div>
          <h2 className="sec-title">
            Everything in <span className="hl-green">{pkg.name}</span>
          </h2>
          {pkg.inherits ? (
            <p className="sec-intro">
              Includes everything in{" "}
              <Link href={`/services/${pkg.inherits.slug}`} className="link-6">
                {pkg.inherits.name}
              </Link>
              , plus the below.
            </p>
          ) : null}
          <div className="svc-feature-grid">
            {pkg.features.map((f) => (
              <div className="pain-card" key={f.title}>
                <div className="mini-icon-service-div">
                  <ServiceIcon name={f.icon} />
                </div>
                <h3 className="card-h">{f.title}</h3>
                <p className="card-p">{f.desc}</p>
              </div>
            ))}
          </div>
          {pkg.category === "Web Design" ? (
            <p className="sec-intro">
              Based in York? See how I approach{" "}
              <Link href="/web-design-york" className="link-6">
                web design and development in York
              </Link>
              , or browse{" "}
              <Link href="/portfolio" className="link-6">
                recent projects
              </Link>
              .
            </p>
          ) : null}
          {related.length ? (
            <p className="sec-intro">
              You might also like{" "}
              {related.map((r, i) => (
                <span key={r.slug}>
                  {i > 0 ? (i === related.length - 1 ? " or " : ", ") : ""}
                  <Link href={`/services/${r.slug}`} className="link-6">
                    {r.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          ) : null}
        </div>
      </section>

      {extrasAfter.map((s) => (
        <ExtraSection section={s} key={s.heading} />
      ))}

      {pkg.howItWorks?.length ? (
        <section className="blog-sec-01">
          <div className="wrap">
            <div className="eyebrow">How it works</div>
            <h2 className="sec-title">
              From first chat <span className="hl-green">to done</span>
            </h2>
            <ol className="svc-steps">
              {pkg.howItWorks.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}.</strong> {step.desc}
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {pkg.bundlePartner ? <BetterTogether partnerSlug={pkg.bundlePartner} /> : null}

      {pkg.faqs?.length ? (
        <section className="sec-faq">
          <JsonLd data={faqJsonLd(pkg.faqs)} />
          <div className="wrap">
            <div className="eyebrow">Questions, answered honestly</div>
            <h2 className="sec-title">
              {pkg.name} <span className="hl-teal">questions</span>
            </h2>
            <div className="faq-list">
              {pkg.faqs.map((f) => (
                <div className="faq-item" key={f.q}>
                  <h3 className="faq-q" style={{ cursor: "default" }}>
                    {f.q}
                  </h3>
                  <p className="faq-a-p">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="blog-sec-02">
        <div className="wrap">
          <div className="svc-review review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-quote">
              &quot;Hannah is so lovely to work with and really knows what she is talking about. She goes
              above and beyond with what you ask of her and I have definitely seen an improvement since
              her services.&quot;
            </p>
            <div className="review-meta">
              <div className="review-avatar-g">E</div>
              <div>
                <div className="review-name">Emily</div>
                <div className="review-src">Google review</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tt-cta">
        <div className="tt-wrap">
          <div className="tt-cta-inner">
            <h2 className="tt-cta-title">
              {pkg.closingHeading ?? (
                <>
                  Ready to <span className="tt-cta-hl">get started?</span>
                </>
              )}
            </h2>
            <p className="tt-cta-sub">{ctaSub(pkg)}</p>
            <div className="tt-cta-row">
              <a target="_blank" rel="noopener noreferrer" href={SITE.calendly} className="tt-cta-btn">
                Book a free chat →
              </a>
              <Link href="/#contact" className="tt-cta-btn tt-cta-btn-ghost">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
