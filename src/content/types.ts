import type { ClinicLocation } from "@/lib/constants";

export type TrustIcon = "shield" | "leaf" | "wave" | "star" | "people";

export type LandingContent = {
  title: string;
  description: string;
  /** The clinic this page advertises. It leads everywhere; the other is listed beside it. */
  location: ClinicLocation;
  otherLocation: ClinicLocation;
  cta: { label: string; short: string };
  nav: readonly { label: string; href: string }[];
  hero: { heading: string; lead: string; note: string };
  trust: readonly { icon: TrustIcon; title: string; text: string }[];
  stats: readonly { value: string; label: string }[];
  faqs: readonly { q: string; a: string }[];
  final: { heading: string; lead: string; cardHeading: string };
  /** GoHighLevel form. Without one, the section offers phone and email instead. */
  form: { id: string; name: string; height: string; hint?: string } | null;
  /** Extra sentence for the footer small print. */
  legal: string;
};
