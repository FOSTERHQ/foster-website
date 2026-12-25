import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { aboutClosingCta } from '../../aboutPageData';
import './AboutCta.css';

export function AboutCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-about-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-cta"
      aria-labelledby="about-cta-heading"
    >
      <Container>
        <div className="about-cta__banner surface-obsidian">
          <div className="about-cta__content">
            <SectionHeading
              id="about-cta-heading"
              eyebrow={aboutClosingCta.eyebrow}
              title={aboutClosingCta.title}
              description={aboutClosingCta.description}
              inverse
            />

            <div className="about-cta__actions" data-about-reveal>
              <Button
                to={siteConfig.routes.products}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore FOSTER Products
              </Button>
              <Button
                to={siteConfig.routes.contact}
                variant="outline"
                size="lg"
              >
                Get in Touch
              </Button>
            </div>
          </div>

          <div className="about-cta__mark" data-about-reveal>
            <Logo variant="symbol-white" size="md" alt="" loading="lazy" />
            <span className="about-cta__tagline">{siteConfig.tagline}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
