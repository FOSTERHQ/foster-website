import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Monitor } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { siteConfig } from '../../../../constants/siteConfig';
import { initDownloadSectionEffects } from '../../downloadEffects';
import { downloadHeroData } from '../../downloadPageData';
import './DownloadHero.css';

export function DownloadHero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const cleanupEffects = initDownloadSectionEffects(heroEl);

    if (prefersReducedMotion()) {
      return cleanupEffects;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-download-hero]', {
        opacity: 0,
        y: 16,
        duration: 0.52,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });
    }, heroEl);

    return () => {
      ctx.revert();
      cleanupEffects();
    };
  }, []);

  const scrollToPlatforms = () => {
    const el = document.getElementById('download-platforms');
    if (!el) return;

    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });

    if (window.location.hash !== '#download-platforms') {
      window.history.replaceState(null, '', '#download-platforms');
    }
  };

  return (
    <section
      ref={heroRef}
      className="download-hero"
      aria-labelledby="download-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="download-hero__inner">
        <div className="download-hero__grid">
          <div className="download-hero__content">
            <div className="download-hero__status-pill" data-download-hero>
              <Monitor size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Windows — Coming soon</span>
            </div>

            <SectionHeading
              id="download-hero-heading"
              eyebrow={downloadHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={downloadHeroData.title}
              description={downloadHeroData.description}
            />

            <TextMotion
              as="p"
              variant="paragraph"
              trigger="mount"
              delay={0.18}
              className="download-hero__notice"
            >
              {downloadHeroData.statusNotice}
            </TextMotion>

            <div className="download-hero__actions" data-download-hero>
              <Button
                type="button"
                variant="primary"
                size="lg"
                icon={
                  <ArrowRight
                    size={18}
                    strokeWidth={1.75}
                    className="download-arrow-right"
                  />
                }
                iconPosition="right"
                onClick={scrollToPlatforms}
              >
                View Platform Status
              </Button>
              <Button
                to={siteConfig.routes.contact}
                variant="outline"
                size="lg"
              >
                Connect with FOSTER
              </Button>
            </div>
          </div>

          <TiltCard
            as="aside"
            stageClassName="download-hero__client-stage"
            className="download-hero__client"
            aria-label="FOSTER Desktop release status overview"
            maxTiltX={9}
            maxTiltY={12}
            maxShift={6}
            data-download-hero=""
          >
            <div className="download-client__top tilt-card__depth-2">
              <div className="download-client__app-id">
                <Logo
                  variant="app-icon-inverse"
                  size="lg"
                  alt="FOSTER application icon"
                />
                <div>
                  <p className="download-client__app-name">FOSTER Desktop</p>
                  <p className="download-client__app-sub">
                    Planned desktop application
                  </p>
                </div>
              </div>
              <span className="download-client__badge">
                <span className="download-client__badge-dot" aria-hidden="true" />
                In development
              </span>
            </div>

            <div className="download-client__meta-list tilt-card__depth-1">
              <div className="download-client__meta-row">
                <span>First planned platform</span>
                <strong>Windows — Coming soon</strong>
              </div>
              <div className="download-client__meta-row">
                <span>Other desktop directions</span>
                <strong>macOS &amp; Linux (uncommitted possibilities)</strong>
              </div>
              <div className="download-client__meta-row">
                <span>Public installer status</span>
                <strong>Not yet released</strong>
              </div>
            </div>

            <div className="download-client__footer tilt-card__depth-1">
              <Logo variant="light" size="sm" alt="" />
              <span>{siteConfig.tagline}</span>
            </div>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
