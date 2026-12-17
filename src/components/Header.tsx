import Image from "next/image";
import { PhoneIcon } from "@/components/Icons";
import type { LandingContent } from "@/content/types";
import { FORM_SECTION_ID } from "@/lib/constants";
import logo from "../../public/images/logo.png";

export default function Header({ page }: { page: LandingContent }) {
  const { location, cta, nav } = page;
  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <a href="#top" className="header-logo" aria-label={`${location.siteName}, top of page`}>
          <Image src={logo} alt={location.siteName} sizes="230px" priority />
        </a>
        <nav className="header-nav" aria-label="Page sections">
          {nav.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a href={location.phoneHref} className="header-phone" aria-label={`Call ${location.phone}`}>
            <PhoneIcon className="btn-icon" />
            <span>{location.phone}</span>
          </a>
          <a href={`#${FORM_SECTION_ID}`} className="btn btn-blue btn-sm">
            <span className="only-wide">{cta.label}</span>
            <span className="only-narrow">{cta.short}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
