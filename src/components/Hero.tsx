import Image from "next/image";
import { CallButton, ConsultButton } from "@/components/CTAButtons";
import type { LandingContent } from "@/content/types";
import autismHero from "../../public/images/autism-hero.webp";

type HeroProps = { page: LandingContent };

/** Light hero: copy on the left, the photo running off the right edge. */
export default function Hero({ page }: HeroProps) {
  return (
    <section id="top" className="split-hero" aria-labelledby="hero-heading">
      <div className="wrap split-inner">
        <div className="split-copy">
          <h1 id="hero-heading">{page.hero.heading}</h1>
          <p className="hero-lead">{page.hero.lead}</p>
          <div className="cta-row">
            <ConsultButton page={page} variant="blue" />
            <CallButton page={page} variant="outline" />
          </div>
          <p className="hero-note">{page.hero.note}</p>
        </div>
      </div>
      <div className="split-photo">
        <Image
          src={autismHero}
          alt="Mother holding her daughter as they smile at each other"
          fill
          priority
          quality={90}
          sizes="(min-width: 1101px) 46vw, 100vw"
        />
      </div>
    </section>
  );
}
