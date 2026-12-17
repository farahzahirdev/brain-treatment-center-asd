import { CallButton, ConsultButton } from "@/components/CTAButtons";
import { PAGE, PARENT_CONCERNS, PARENT_QUOTES } from "@/content/copy";

export function ParentConcerns() {
  return (
    <section id="parents" className="concerns" aria-labelledby="parents-heading">
      <div className="wrap concerns-grid">
        <div className="concerns-head">
          <h2 id="parents-heading">You know your child. We hear you.</h2>
          <p>What parents often tell us, and how MeRT is different.</p>
          <div className="cta-row">
            <ConsultButton page={PAGE} variant="blue" />
          </div>
        </div>
        <dl className="concerns-list">
          {PARENT_CONCERNS.map((item) => (
            <div key={item.concern}>
              <dt>{item.concern}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ParentQuotes() {
  const [lead, second] = PARENT_QUOTES;
  return (
    <section className="quotes" aria-labelledby="quotes-heading">
      <div className="wrap">
        <h2 id="quotes-heading" className="quotes-label">
          From parents who have been here
        </h2>
        <div className="quotes-grid">
          {[lead, second].map((item) => (
            <figure key={item.name}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                <strong>{item.name}</strong>, {item.detail}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="quotes-foot">
          <p>Individual results vary.</p>
          <CallButton page={PAGE} variant="cyan" />
        </div>
      </div>
    </section>
  );
}
