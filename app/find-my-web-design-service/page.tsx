import "@/styles/vendor/pages/find-my-web-design-service.css";

/* ===== PAGE: Find my web design service (/find-my-web-design-service)
   An interactive quiz that points visitors to the right service. ===== */

import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonLd";
import { ServiceFinderQuiz } from "@/components/sections/quiz/ServiceFinderQuiz";

export const metadata = pageMetadata({
  title: "Find my web design service | Jorvik Web Dev",
  description:
    "Not sure which web design service you need? Answer a few quick questions and I'll point you to the right fit: website, SEO, UX, maintenance or a custom build.",
  path: "/find-my-web-design-service",
});

export default function FindMyWebDesignServicePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Find my web design service", path: "/find-my-web-design-service" },
        ])}
      />
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Service finder</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">Which service</span>
            <span className="tt-hw tt-hw-g">is right</span>
            <span className="tt-hw tt-hw-t">for you?</span>
          </h1>
          <p className="tt-hero-sub">
            Answer five quick questions and I&apos;ll point you to the service that fits, with no
            sign-up and no sales pitch. It takes about a minute.
          </p>
          <div className="tt-hero-visual">
            <img src="/images/JWD---Tips.svg" alt="Illustration representing the Jorvik Web Dev service finder" className="tt-computer" />
          </div>
        </div>
      </section>
      <section id="services" className="quiz">
        <div className="wrap">
          <div className="eyebrow">Find your service</div>
        </div>
        <div className="jwd-quiz-wrap">
          <ServiceFinderQuiz />
        </div>
      </section>
    </>
  );
}
