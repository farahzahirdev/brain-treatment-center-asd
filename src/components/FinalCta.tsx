import { CallButton } from "@/components/CTAButtons";
import LeadForm from "@/components/LeadForm";
import type { LandingContent } from "@/content/types";
import { FORM_SECTION_ID, HOURS_LABEL } from "@/lib/constants";

export default function FinalCta({ page }: { page: LandingContent }) {
  const { location, otherLocation, final, form } = page;

  return (
    <section className="final" aria-labelledby="final-heading">
      <div className="wrap final-grid">
        <div className="final-side">
          <div className="final-copy">
            <h2 id="final-heading">{final.heading}</h2>
            <p className="final-lead">{final.lead}</p>
            {form && <CallButton page={page} variant="blue" />}
          </div>
          <div className="final-visit">
            <div className="final-places">
              {[location, otherLocation].map((place) => (
                <address key={place.city} className="final-info">
                  <h3>{place.city}</h3>
                  <a href={place.mapsUrl} target="_blank" rel="noopener noreferrer">
                    {place.address[0]}
                    <br />
                    {place.address[1]}
                  </a>
                  <a href={place.phoneHref}>{place.phone}</a>
                </address>
              ))}
            </div>
            <p className="final-hours">Both clinics: {HOURS_LABEL}</p>
            <iframe
              className="final-map"
              src={location.mapsEmbedUrl}
              title={`Map showing ${location.siteName}, ${location.address[0]}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
        <div id={FORM_SECTION_ID} className={`final-form${form ? "" : " final-call"}`}>
          <h3>{final.cardHeading}</h3>
          {form ? (
            <>
              {form.hint && <p className="form-hint">{form.hint}</p>}
              <LeadForm form={form} />
            </>
          ) : (
            <>
              <p>Call and speak with our New Patient Coordinator, {HOURS_LABEL}.</p>
              <CallButton page={page} variant="blue" />
              <p>
                After hours, email{" "}
                <a href="mailto:info@braintreatmentusa.com?subject=Free%20consultation">
                  info@braintreatmentusa.com
                </a>{" "}
                and we&rsquo;ll reply within one business day.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
