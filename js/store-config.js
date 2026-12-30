/**
 * Awakened Parenting — single outbound-link and form config.
 *
 * Change buy links and form endpoints here only. Do not put secret keys in this file.
 *
 * Workbook:
 *   products["awakened-parenting-vol-1"].url is the live Whop product page.
 *
 * Memberships and other offers:
 *   Show a buy button only when stripePaymentLink is a non-empty URL
 *   AND status is "available".
 *   Until then the page shows Coming soon and a waitlist link.
 *
 * Forms:
 *   Set forms.waitlistEndpoint or forms.contactEndpoint to an https URL
 *   that accepts POST. Leave null to keep the non-working form hidden.
 *   A form service has not been chosen yet.
 *
 * Free guide:
 *   freeGuide.file stays null until a finished PDF, with real links, is ready.
 *   Do not publish a file that still contains [link ...] placeholders.
 */
window.AWAKENED_PARENTING_STORE = {
  whopStore: "https://whop.com/the-witch-ology-and-alchemy-institution/",
  forms: {
    waitlistEndpoint: null,
    contactEndpoint: null
  },
  freeGuide: {
    name: "Five-Minute Connection Rituals",
    file: null,
    status: "slot"
  },
  products: {
    "awakened-parenting-vol-1": {
      name: "Awakened Parenting: Volume I Family Workbook",
      price: "$24",
      status: "available",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution/awakened-parenting-volume-i-family-workbook/",
      stripePaymentLink: null
    },
    "welcome-doorstep": {
      name: "Welcome — The Doorstep",
      price: "$49/month · $490/year",
      status: "coming-soon",
      url: null,
      stripePaymentLink: null
    },
    "member-circle": {
      name: "Member Circle — The Circle",
      price: "$99/month · $990/year",
      status: "coming-soon",
      url: null,
      stripePaymentLink: null
    },
    "inner-circle": {
      name: "Inner Circle — The Keeper’s Table",
      price: "$199/month · $1,990/year",
      status: "coming-soon",
      url: null,
      stripePaymentLink: null
    },
    "founders-crown": {
      name: "Founder’s Crown",
      price: "$5,000/year only",
      status: "coming-soon",
      url: null,
      stripePaymentLink: null
    }
  }
};
