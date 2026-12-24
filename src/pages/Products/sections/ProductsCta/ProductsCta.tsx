import { useEffect, useRef } from 'react';
import { ArrowRight, Monitor } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { productsClosingCta } from '../../productsPageData';
import './ProductsCta.css';

export function ProductsCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-products-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="products-cta"
      aria-labelledby="products-cta-heading"
    >
      <Container>
        <div
          className="products-cta__banner surface-obsidian"
          data-products-reveal
        >
          <div className="products-cta__content">
            <SectionHeading
              id="products-cta-heading"
              eyebrow={productsClosingCta.eyebrow}
              title={productsClosingCta.title}
              description={productsClosingCta.description}
              inverse
            />

            <div className="products-cta__actions">
              <Button
                to={siteConfig.routes.contact}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Connect with FOSTER
              </Button>
              <Button
                to={siteConfig.routes.download}
                variant="outline"
                size="lg"
              >
                View Desktop Roadmap
              </Button>
            </div>
          </div>

          <div className="products-cta__aside">
            <Logo variant="tagline-light" size="md" alt="" loading="lazy" />
            <p className="products-cta__availability">
              <Monitor size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{productsClosingCta.availabilityNote}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
