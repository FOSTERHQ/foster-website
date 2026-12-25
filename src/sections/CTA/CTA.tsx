import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { Logo } from '../../components/Logo/Logo';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import './CTA.css';

const PLATFORM_SHORTCUTS = [
  {
    label: 'Communication',
    summary: 'Channels, direct threads & message screening',
    path: `${siteConfig.routes.home}#communication`,
  },
  {
    label: 'Collaboration',
    summary: 'Connected workspaces, teams & shared projects',
    path: `${siteConfig.routes.home}#collaboration`,
  },
  {
    label: 'Meetings',
    summary: 'Voice rooms, video sessions & discussion alignment',
    path: `${siteConfig.routes.home}#meetings`,
  },
  {
    label: 'Productivity',
    summary: 'Tasks, organized files & focused notifications',
    path: `${siteConfig.routes.home}#productivity`,
  },
  {
    label: 'Security & Trust',
    summary: 'Privacy-first design & clear organizational access',
    path: `${siteConfig.routes.home}#security`,
  },
] as const;

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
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
          <div className="cta-banner__grid">
            <div className="cta-banner__content">
              <div className="cta-banner__mark" data-cta-reveal>
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  loading="lazy"
                  className="cta-banner__symbol"
                />
                <span className="cta-banner__tagline">{siteConfig.tagline}</span>
              </div>

              <div className="cta-banner__heading">
                <SectionHeading
                  id="cta-heading"
                  eyebrow="06 / Get Started"
                  title="A better way to work starts here."
                  description="Bring conversations, teams and everyday work together in one connected experience. Discover a more organised way to work with FOSTER."
                  inverse
                />
              </div>

              <div className="cta-section__actions" data-cta-reveal>
                <Button
                  to={siteConfig.routes.products}
                  variant="light"
                  size="lg"
                  icon={<ArrowRight size={18} strokeWidth={1.75} />}
                  iconPosition="right"
                >
                  Explore FOSTER
                </Button>
                <Button
                  to={`${siteConfig.routes.home}#ecosystem`}
                  variant="outline"
                  size="lg"
                >
                  Discover the Platform
                </Button>
              </div>
            </div>

            <div className="cta-banner__panel" data-cta-reveal>
              <div className="cta-banner__panel-head">
                <Logo variant="light" size="sm" alt="" loading="lazy" />
                <span className="cta-banner__panel-status">
                  Platform Architecture
                </span>
              </div>

              <nav
                className="cta-banner__shortcuts"
                aria-label="Platform capabilities overview"
              >
                {PLATFORM_SHORTCUTS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    className="cta-shortcut"
                  >
                    <div className="cta-shortcut__text">
                      <span className="cta-shortcut__label">{item.label}</span>
                      <span className="cta-shortcut__summary">
                        {item.summary}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.75}
                      className="cta-shortcut__arrow"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>

              <p className="cta-banner__platforms">
                <Monitor size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  Planned desktop client for Windows, macOS, and Linux —{' '}
                  <Link
                    to={siteConfig.routes.download}
                    className="cta-banner__platform-link"
                  >
                    view desktop roadmap
                  </Link>
                </span>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
