import { trustPrinciplesList } from '../securityData';

export function TrustPrinciples() {
  return (
    <div className="sec-subblock sec-principles" data-security-reveal>
      <div className="sec-principles__grid">
        <div className="sec-principles__intro">
          <div className="sec-subblock__header">
            <p className="sec-subblock__eyebrow">
              Transparency &amp; Responsibility
            </p>
            <h3 className="sec-subblock__title">
              Trust is built through transparency.
            </h3>
            <p className="sec-subblock__desc">
              Enterprise software earns confidence through clear boundaries,
              accountable design choices, and honest communication about what is
              in place today versus what is being engineered next.
            </p>
          </div>

          <div className="sec-principles__statement">
            <p>
              FOSTER presents planned security and privacy controls clearly as
              conceptual product design rather than claiming third-party audits,
              compliance certifications, or live infrastructure that have not
              been independently verified.
            </p>
          </div>
        </div>

        <dl className="sec-principles__ledger">
          {trustPrinciplesList.map((item) => (
            <div key={item.index} className="sec-principle-row">
              <dt className="sec-principle-row__term">
                <span className="sec-principle-row__index">{item.index}</span>
                <span>{item.title}</span>
              </dt>
              <dd className="sec-principle-row__desc">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
