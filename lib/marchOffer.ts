/* =============================================================================
   The March website offer - single source of truth for every number on the
   /march-website-offer landing page. Edit here and the whole page updates.
   ============================================================================= */

import { SITE } from "./site";

export const MARCH_OFFER = {
  /** Build. */
  fastTrackPrice: 495,
  maxPages: 5,

  /** Required care plan. */
  maintainMonthly: 55,
  maintainMonths: 6,

  /** 495 + (55 x 6) = 825. */
  totalSixMonths: 825,

  /** Split payment for the build (not a care-plan charge). */
  payToBook: 245,
  payAtLaunch: 250,

  /** Optional extra. */
  logoAddonPrice: 80,

  /** One round of changes before launch. */
  changeRounds: 1,

  /** Limited run. placesLeft is updated by hand. */
  places: 4,
  placesLeft: 4,
  builtMonth: "March 2027",

  buildTime: "about a week once I have all your words and images",

  calendly: SITE.calendly,
} as const;
