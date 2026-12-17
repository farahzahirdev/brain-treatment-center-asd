import type { Metadata } from "next";
import type { LandingContent } from "@/content/types";

export function landingMetadata({ title, description, hero, location }: LandingContent): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: hero.heading,
      description,
      siteName: location.siteName,
      locale: "en_US",
      type: "website",
    },
  };
}
