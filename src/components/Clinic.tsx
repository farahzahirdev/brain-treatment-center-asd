import Image from "next/image";
import { ConsultButton } from "@/components/CTAButtons";
import type { LandingContent } from "@/content/types";
import { CLINIC_SECTION_ID } from "@/lib/constants";
import drKim from "../../public/images/dr-kim.webp";

export default function Clinic({
  page,
  heading,
  bio,
  children,
}: {
  page: LandingContent;
  heading: string;
  bio: string;
  children?: React.ReactNode;
}) {
  return (
    <section id={CLINIC_SECTION_ID} className="clinic" aria-labelledby="clinic-heading">
      <div className="wrap">
        <h2 id="clinic-heading">{heading}</h2>
        <dl className="stats-row">
          {page.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={`wrap people${children ? "" : " people-compact"}`}>
        <div className="kim-photo">
          <Image
            src={drKim}
            alt="Dr. Julie Kim, Medical Director"
            fill
            sizes="(min-width: 821px) 38vw, 92vw"
          />
        </div>
        <div className="kim-bio">
          <h3>Dr. Julie Kim, M.D., FACP</h3>
          <p className="kim-role">Medical Director since 2013</p>
          <p>{bio}</p>
          <div className="cta-row kim-cta">
            <ConsultButton page={page} variant="blue" />
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
