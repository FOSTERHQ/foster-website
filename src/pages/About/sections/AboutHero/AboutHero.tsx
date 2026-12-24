import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { aboutHeroData } from '../../aboutPageData';
import './AboutHero.css';

export function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-about-hero]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="about-hero"
      aria-labelledby="about-hero-heading"
    >
      <Container className="about-hero__inner">
        <div className="about-hero__grid">
          <div className="about-hero__content" data-about-hero>
            <SectionHeading
              id="about-hero-heading"
              eyebrow={aboutHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={aboutHeroData.title}
              description={aboutHeroData.description}
            />

            <div className="about-hero__actions">
              <Button
                to={siteConfig.routes.products}
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore Products
              </Button>
              <Button
                to={siteConfig.routes.contact}
                variant="outline"
                size="lg"
              >
                Contact FOSTER
              </Button>
            </div>
          </div>

          <div className="about-hero__brand-card surface-obsidian" data-about-hero>
            <div className="about-hero__logo-stage">
              <Logo variant="stacked-light" size="lg" alt="FOSTER" />
            </div>
            <p className="about-hero__brand-note">
              {aboutHeroData.brandCardNote}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
