import { ArrowIcon, PhoneIcon } from "@/components/Icons";
import type { LandingContent } from "@/content/types";
import { FORM_SECTION_ID } from "@/lib/constants";

type ButtonProps = {
  page: LandingContent;
  variant: "blue" | "cyan" | "white" | "outline";
  className?: string;
};

/** Primary CTA: scrolls to the on-page consultation section. */
export function ConsultButton({ page, variant, className = "" }: ButtonProps) {
  return (
    <a href={`#${FORM_SECTION_ID}`} className={`btn btn-${variant} ${className}`.trim()}>
      <span>{page.cta.label}</span>
      <ArrowIcon className="btn-arrow" />
    </a>
  );
}

/** Primary CTA: click to call the clinic this page advertises. */
export function CallButton({ page, variant, className = "" }: ButtonProps) {
  return (
    <a href={page.location.phoneHref} className={`btn btn-${variant} ${className}`.trim()}>
      <PhoneIcon className="btn-icon" />
      <span>Call {page.location.phone}</span>
    </a>
  );
}
