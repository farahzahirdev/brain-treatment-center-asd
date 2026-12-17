import Clinic from "@/components/Clinic";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import LandingShell from "@/components/LandingShell";
import { ParentConcerns, ParentQuotes } from "@/components/Parents";
import { PAGE } from "@/content/copy";
import { landingMetadata } from "@/lib/metadata";

export const metadata = landingMetadata(PAGE);

export default function Home() {
  return (
    <LandingShell page={PAGE} hero={<Hero page={PAGE} />}>
      <ParentConcerns />
      <HowItWorks page={PAGE} />
      <ParentQuotes />
      <Clinic
        page={PAGE}
        heading="The clinic where MeRT began"
        bio="Dr. Kim is a board-certified internist with over 20 years of medical experience. Dr. Kim sets the standards for how brain maps guide each child’s plan, and trains other physicians in MeRT."
      />
    </LandingShell>
  );
}
