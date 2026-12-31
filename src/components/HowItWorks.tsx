import Image from "next/image";
import Brainwaves from "@/components/Brainwaves";
import { CallButton, ConsultButton } from "@/components/CTAButtons";
import Reveal from "@/components/Reveal";
import type { LandingContent } from "@/content/types";
import eeg from "../../public/images/autism-eeg.webp";
import mert from "../../public/images/autism-mert.webp";
import brainMap from "../../public/images/map.webp";

const STEPS = [
  {
    title: "Record",
    text: "Your child wears a soft cap with sensors while we record brainwaves and heart rhythm. It is painless, and nothing is stimulated.",
    image: eeg,
    alt: "Clinician fitting an EEG sensor cap on a smiling child seated in a chair",
    position: "38% 50%",
  },
  {
    title: "Map",
    text: "A clinician reads the results alongside your child’s history and walks you through them in plain language.",
    image: brainMap,
    alt: "Clinician pointing to brain maps in a qEEG report on a tablet",
    position: "50% 30%",
  },
  {
    title: "Personalize",
    text: "Where, how fast and how strongly we stimulate all come from that map. We repeat it as treatment goes on and adjust the plan.",
    image: mert,
    alt: "Clinician holding the magnetic coil at a boy’s forehead while he relaxes in a chair with a book",
    position: "68% 50%",
  },
] as const;

export default function HowItWorks({ page }: { page: LandingContent }) {
  return (
    <section id="how-it-works" className="how" aria-labelledby="how-heading">
      <div className="wrap how-head">
        <h2 id="how-heading">No two brains get the same plan</h2>
        <p>
          MeRT&reg; (Magnetic e-Resonance Therapy) is EEG-guided magnetic stimulation. We measure
          first, then treat.
        </p>
      </div>
      <Reveal className="how-stage">
        <Brainwaves id="how-wave" className="how-wave" />
        <ol className="wrap how-steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <div className="how-photo">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 821px) 30vw, 40vw"
                  style={{ objectPosition: step.position }}
                />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
      <div className="wrap cta-row how-cta">
        <ConsultButton page={page} variant="blue" />
        <CallButton page={page} variant="outline" />
      </div>
    </section>
  );
}
