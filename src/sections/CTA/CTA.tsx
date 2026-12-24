import { useEffect, useRef } from 'react';
import { ArrowRight, Monitor } from 'lucide-react';
import { animateStaggeredReveal } from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { Logo } from '../../components/Logo/Logo';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import './CTA.css';

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-cta-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="cta-section"
      aria-labelledby="cta-heading"
    >
      <Container>
        <div className="cta-banner surface-obsidian">
          <div className="cta-banner__mark" data-cta-reveal>
            <Logo
              variant="symbol-white"
              size="md"
              alt=""
              className="cta-banner__symbol"
            />
            <span className="cta-banner__tagline">{siteConfig.tagline}</span>
          </div>

          <div className="cta-banner__heading" data-cta-reveal>
            <SectionHeading
              id="cta-heading"
              eyebrow="Get Started"
              title="Bring your team conversations and work together."
              description="Download the FOSTER desktop application or connect with our team to learn more about enterprise deployment."
              align="center"
              inverse
            />
          </div>

          <div className="cta-section__actions" data-cta-reveal>
            <Button
              to={siteConfig.routes.download}
              variant="light"
              size="lg"
              icon={<ArrowRight size={18} strokeWidth={1.75} />}
              iconPosition="right"
            >
              Download FOSTER
            </Button>
            <Button
              to={siteConfig.routes.contact}
              variant="outline"
              size="lg"
            >
              Contact Sales
            </Button>
          </div>

          <p className="cta-banner__platforms" data-cta-reveal>
            <Monitor size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>
              Dedicated desktop client for Windows, macOS, and Linux
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}
