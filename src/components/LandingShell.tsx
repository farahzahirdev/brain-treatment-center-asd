import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TrustBar from "@/components/TrustBar";
import type { LandingContent } from "@/content/types";

/** Header, trust bar, FAQ, consultation section and footer around the page sections. */
export default function LandingShell({
  page,
  hero,
  children,
}: {
  page: LandingContent;
  hero: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main">
        {hero}
        <TrustBar items={page.trust} />
        {children}
        <Faq page={page} />
        <FinalCta page={page} />
      </main>
      <Footer page={page} />
    </>
  );
}
