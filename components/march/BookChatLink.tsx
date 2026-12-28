"use client";

/* =============================================================================
   COMPONENT: BookChatLink  (/march-website-offer)
   A Calendly "book a free chat" link that fires a single Vercel Analytics
   `book_chat_click` event (no personal data) when clicked. Used for every
   Calendly link on the offer and thank-you pages.
   ============================================================================= */

import { track } from "@vercel/analytics";
import { MARCH_OFFER } from "@/lib/marchOffer";

export function BookChatLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={MARCH_OFFER.calendly}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("book_chat_click", { source: "march-offer" })}
    >
      {children}
    </a>
  );
}
