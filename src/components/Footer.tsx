import Image from "next/image";
import type { LandingContent } from "@/content/types";
import logo from "../../public/images/logo.png";

export default function Footer({ page }: { page: LandingContent }) {
  const { location, legal } = page;
  const links = [
    { label: "Privacy Policy", href: `${location.siteUrl}/privacy-policy/` },
    { label: "Terms & Conditions", href: `${location.siteUrl}${location.termsPath}` },
    { label: "Disclaimer", href: `${location.siteUrl}/disclaimer/` },
  ];

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Image src={logo} alt={location.siteName} sizes="210px" />
          <p>
            New patients: <a href={location.phoneHref}>{location.phone}</a>
          </p>
        </div>
        <p className="footer-legal">
          This page is for general information and is not medical advice. Treatment is provided only
          after a clinical evaluation, and individual results vary. {legal} If you are in crisis or
          thinking about suicide, call or text <a href="tel:988">988</a> at any time.
        </p>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {location.siteName}
          </span>
          <nav aria-label="Legal">
            {links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
