import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { trustPrinciplesList } from '../../securityData';
import './TrustPrinciples.css';

export function TrustPrinciples() {
  return (
    <div className="sec-subblock sec-principles">
      <div className="sec-principles__grid">
        <div className="sec-principles__intro">
          <div className="sec-subblock__header">
            <TextMotion
              as="p"
              variant="eyebrow"
              className="sec-subblock__eyebrow"
            >
              Transparency &amp; Responsibility
            </TextMotion>
            <TextMotion
              as="h3"
              variant="heading"
              className="sec-subblock__title"
            >
              Trust is built through transparency.
            </TextMotion>
            <TextMotion
              as="p"
              variant="paragraph"
              delay={0.1}
              className="sec-subblock__desc"
            >
              Enterprise software earns confidence through clear boundaries,
              accountable design choices, and honest communication about what is
              in place today versus what is being engineered next.
            </TextMotion>
          </div>

          <div className="sec-principles__statement">
            <TextMotion as="p" variant="paragraph" delay={0.14}>
              FOSTER presents planned security and privacy controls clearly as
              conceptual product design rather than claiming third-party audits,
              compliance certifications, or live infrastructure that have not
              been independently verified.
            </TextMotion>
          </div>
        </div>

        <dl className="sec-principles__ledger" data-security-reveal>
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
