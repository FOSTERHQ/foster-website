import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { contactClosingCta } from '../../contactPageData';
import './ContactCta.css';

export function ContactCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-contact-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-cta"
      aria-labelledby="contact-cta-heading"
    >
      <Container>
        <div className="contact-cta__banner surface-obsidian">
          <div className="contact-cta__content">
            <SectionHeading
              id="contact-cta-heading"
              eyebrow={contactClosingCta.eyebrow}
              title={contactClosingCta.title}
              description={contactClosingCta.description}
              inverse
            />

            <div className="contact-cta__actions" data-contact-reveal>
              <Button
                to={siteConfig.routes.products}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore Products
              </Button>
              <Button
                to={siteConfig.routes.about}
                variant="outline"
                size="lg"
              >
                About FOSTER
              </Button>
            </div>
          </div>

          <div className="contact-cta__mark" data-contact-reveal>
            <Logo
              variant="stacked-light"
              size="md"
              alt="FOSTER"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
