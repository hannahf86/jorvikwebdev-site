/* =============================================================================
   COMPONENT: ServiceFaq - a visible FAQ block (not a hidden accordion) plus the
   matching FAQPage JSON-LD. Used on the service pages so the answers are both
   readable by people and quotable by AI search / rich results.
   ============================================================================= */

import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/jsonLd";

export function ServiceFaq({
  eyebrow = "FAQ",
  lead,
  accent,
  items,
}: {
  eyebrow?: string;
  lead: string;
  accent: string;
  items: { q: string; a: string }[];
}) {
  return (
    <section className="blog-sec-02">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="sec-title">
          {lead} <span className="text-span-71">{accent}</span>
        </h2>
        {items.map((it) => (
          <div key={it.q}>
            <h3 className="tip-h3">{it.q}</h3>
            <p className="sec-intro">{it.a}</p>
          </div>
        ))}
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </section>
  );
}
