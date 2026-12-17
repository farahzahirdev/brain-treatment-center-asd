import { CLINIC_SECTION_ID, FAQ_SECTION_ID, NEWPORT_BEACH, SAN_DIEGO } from "@/lib/constants";
import type { LandingContent } from "./types";

/**
 * MeRT for autism is off-label: keep that disclosure on the page.
 * By client direction, no insurance, TRICARE or coverage messaging here.
 */
export const PAGE: LandingContent = {
  title: "EEG-Guided MeRT for Autism in Newport Beach | Brain Treatment Center",
  description: `Personalized, drug-free MeRT® for children, teens and adults with autism, guided by their own brain map. Free consultation: ${NEWPORT_BEACH.phone}.`,
  location: NEWPORT_BEACH,
  otherLocation: SAN_DIEGO,
  cta: { label: "Find out if you Qualify", short: "Qualify" },
  nav: [
    { label: "For parents", href: "#parents" },
    { label: "How MeRT works", href: "#how-it-works" },
    { label: "Our clinic", href: `#${CLINIC_SECTION_ID}` },
    { label: "FAQ", href: `#${FAQ_SECTION_ID}` },
  ],
  hero: {
    heading: "Autism care guided by your child’s own brain map",
    lead: "MeRT® starts with a painless EEG that shows how your child’s brain is working. Then we shape gentle, drug-free treatment around what we find.",
    note: "In Newport Beach and San Diego. MeRT for autism is an off-label use.",
  },
  trust: [
    { icon: "wave", title: "EEG-guided", text: "Planned from your child’s data" },
    { icon: "leaf", title: "Drug-free", text: "No needles, no sedation" },
    { icon: "people", title: "You can stay", text: "Parents are welcome in the room" },
    { icon: "star", title: "Adds to current care", text: "Keep ABA, speech and OT going" },
  ],
  stats: [
    { value: "6,000+", label: "patients treated" },
    { value: "20,000+", label: "EEGs reviewed" },
    { value: "100+", label: "physicians trained" },
  ],
  faqs: [
    {
      q: "Is MeRT safe for children?",
      a: "It is noninvasive and generally well tolerated. The most common side effect is a mild, short-lived headache. Seizure is rare, and we screen every child for risk factors before treatment.",
    },
    {
      q: "Is MeRT FDA-approved for autism?",
      a: "No. The equipment is FDA-cleared for depression and OCD, and using it for autism is off-label. Research is still early and every child responds differently, so we talk through what is and isn’t known first.",
    },
    {
      q: "How young can my child start?",
      a: "We’ve worked with children as young as three, as well as teens and adults. If your child can sit for short sessions, we can usually adapt to them.",
    },
    {
      q: "How long does it take?",
      a: "It begins with a two-week assessment period. Most programs run 4 to 8 weeks, with weekday sessions in two-week blocks. Families from out of town stay nearby for each block.",
    },
  ],
  final: {
    heading: "Let’s talk about your child",
    lead: "Tell our New Patient Coordinator what your family is dealing with and ask anything you like. The consultation is free, with no obligation.",
    cardHeading: "Find out if you Qualify",
  },
  /**
   * The shared TMS form. It also asks for insurance and antidepressant history, so swap in an
   * autism form (id, name, height) and drop the hint once GoHighLevel has one.
   */
  form: {
    id: "1Ka3Qgz6zqgsBjaMG92E",
    name: "TMS: New Web Inquiry + Params",
    height: "2142",
    hint: "If a question doesn’t apply to your child, pick the closest answer.",
  },
  legal: "MeRT is not FDA-approved for autism. Its use for autism is off-label.",
};

export const PARENT_CONCERNS = [
  {
    concern: "“We’ve tried everything.”",
    answer: "MeRT adds something new: a look at brain activity, not only behavior.",
  },
  {
    concern: "“I don’t want another medication.”",
    answer: "Treatment uses gentle magnetic pulses. Nothing to swallow, no sedation.",
  },
  {
    concern: "“What works for other kids doesn’t work for mine.”",
    answer: "No template. Your child’s own EEG sets the plan.",
  },
  {
    concern: "“How will we know if it’s doing anything?”",
    answer: "We repeat the brain map during treatment and go through the changes with you.",
  },
] as const;

/** Quoted word for word from the clinic's autism page. Don't edit the wording. */
export const PARENT_QUOTES = [
  {
    quote:
      "MeRT did not cure my child. However, out of many therapies I had for him for the past several years, this has been the most effective therapy by far…",
    name: "J. H.",
    detail: "father, traveled from South Korea",
  },
  {
    quote: "There are notable improvements in her cognition and her ability to focus at school.",
    name: "Grace H.",
    detail: "mother",
  },
] as const;
