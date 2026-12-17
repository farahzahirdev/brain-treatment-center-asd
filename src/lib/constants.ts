/** Clinic details and section ids. Page copy lives in src/content/copy.ts. */
export const FORM_SECTION_ID = "consultation";
export const CLINIC_SECTION_ID = "our-clinic";
export const FAQ_SECTION_ID = "faq";

/** Sent to the shared GHL form as ?lp= so the "Landing Page" field shows which page a lead came from. */
export const LANDING_PAGE_LP = "newport beach";

export const HOURS_LABEL = "Monday to Friday, 9 am to 5 pm";

export type ClinicLocation = {
  city: string;
  siteName: string;
  siteUrl: string;
  termsPath: string;
  phone: string;
  phoneHref: string;
  address: readonly [string, string];
  mapsUrl: string;
  mapsEmbedUrl: string;
};

/** If tracking numbers are issued, change phone and phoneHref here and every CTA follows. */
export const NEWPORT_BEACH: ClinicLocation = {
  city: "Newport Beach",
  siteName: "Brain Treatment Center Newport Beach",
  siteUrl: "https://braintreatmentnewportbeach.com",
  termsPath: "/terms-conditions/",
  phone: "(949) 418-1108",
  phoneHref: "tel:+19494181108",
  address: ["1601 Dove St #275", "Newport Beach, CA 92660"],
  // The clinic's Google listing, the same one its own website embeds.
  mapsUrl: "https://www.google.com/maps?cid=14047365927885648856",
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
    "Brain Treatment Center, 1601 Dove St #275, Newport Beach, CA 92660",
  )}&ll=33.66441,-117.8665344&z=15&output=embed`,
};

const SAN_DIEGO_QUERY = encodeURIComponent(
  "Brain Treatment Center San Diego, 2445 Fifth Ave #300, San Diego, CA 92101",
);

export const SAN_DIEGO: ClinicLocation = {
  city: "San Diego",
  siteName: "Brain Treatment Center San Diego",
  siteUrl: "https://braintreatmentsandiego.com",
  termsPath: "/terms-and-conditions/",
  phone: "(949) 418-1108",
  phoneHref: "tel:+19494181108",
  address: ["2445 Fifth Ave #300", "San Diego, CA 92101"],
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${SAN_DIEGO_QUERY}`,
  mapsEmbedUrl: `https://www.google.com/maps?q=${SAN_DIEGO_QUERY}&z=15&output=embed`,
};
