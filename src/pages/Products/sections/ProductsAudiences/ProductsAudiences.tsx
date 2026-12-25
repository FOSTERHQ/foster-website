import { useLayoutEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { audienceProfiles } from '../../productsPageData';
import './ProductsAudiences.css';

export function ProductsAudiences() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-products-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="products-audiences surface-subtle"
      aria-labelledby="products-audiences-heading"
    >
      <Container className="products-section__inner">
        <div className="products-section__header">
          <SectionHeading
            id="products-audiences-heading"
            eyebrow="Built for Every Scale"
            title="Structured for different teams."
            description="FOSTER is designed to support individual clarity today while scaling naturally across multi-team companies without unnecessary administrative noise."
          />
        </div>

        <div className="products-audiences__grid">
          {audienceProfiles.map((profile) => (
            <article
              key={profile.id}
              className={`audience-card audience-card--${profile.id}`}
              data-products-reveal
            >
              <div className="audience-card__top">
                <span className="audience-card__index">{profile.index}</span>
                <span className="audience-card__pill">
                  {profile.primaryNeed}
                </span>
              </div>
              <TextMotion
                as="h3"
                variant="heading"
                delay={0.04}
                className="audience-card__name"
              >
                {profile.audience}
              </TextMotion>
              <TextMotion
                as="p"
                variant="paragraph"
                delay={0.08}
                className="audience-card__headline"
              >
                {profile.headline}
              </TextMotion>
              <TextMotion
                as="p"
                variant="paragraph"
                delay={0.12}
                className="audience-card__desc"
              >
                {profile.description}
              </TextMotion>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
