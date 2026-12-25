import { useLayoutEffect, useRef } from 'react';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { initDownloadSectionEffects } from '../../downloadEffects';
import { desktopBenefits } from '../../downloadPageData';
import './DownloadBenefits.css';

export function DownloadBenefits() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return initDownloadSectionEffects(root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="download-benefits surface-subtle"
      aria-labelledby="download-benefits-heading"
    >
      <Container className="download-section__inner">
        <div className="download-benefits__grid">
          <div className="download-benefits__header">
            <SectionHeading
              id="download-benefits-heading"
              eyebrow="Why Desktop?"
              title="Built as a dedicated workspace."
              description="FOSTER prioritizes a dedicated desktop client so communication and structured collaboration stay calm and intentional throughout daily work."
            />
          </div>

          <ol className="download-benefits__list" data-download-group>
            {desktopBenefits.map((benefit) => (
              <li
                key={benefit.index}
                className="download-benefit-row"
                data-download-reveal="item"
              >
                <span className="download-benefit-row__index">
                  {benefit.index}
                </span>
                <div className="download-benefit-row__body">
                  <TextMotion
                    as="h3"
                    variant="heading"
                    delay={0.04}
                    className="download-benefit-row__title"
                  >
                    {benefit.title}
                  </TextMotion>
                  <TextMotion
                    as="p"
                    variant="paragraph"
                    delay={0.1}
                    className="download-benefit-row__desc"
                  >
                    {benefit.description}
                  </TextMotion>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
