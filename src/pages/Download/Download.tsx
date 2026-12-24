import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckSquare,
  ChevronDown,
  FileText,
  MessageSquare,
  Monitor,
  Users,
  Video,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  animatePanelFade,
  animateStaggeredReveal,
  prefersReducedMotion,
} from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { Logo } from '../../components/Logo/Logo';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import { handleTabListKeyDown } from '../../hooks/useTabNavigation';
import {
  desktopBenefits,
  desktopPreviewAreas,
  downloadClosingCta,
  downloadFaqs,
  downloadHeroData,
  intendedOnboardingSteps,
  platformAvailabilityList,
} from './downloadPageData';
import type { DesktopAreaId } from './downloadPageData';
import './Download.css';

const DESKTOP_ICONS: Record<DesktopAreaId, typeof MessageSquare> = {
  direct: MessageSquare,
  workspaces: Building2,
  groups: Users,
  meetings: Video,
  projects: CheckSquare,
  files: FileText,
};

export function Download() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const desktopPanelRef = useRef<HTMLDivElement>(null);

  const [activeDesktopId, setActiveDesktopId] =
    useState<DesktopAreaId>('direct');
  const prevDesktopRef = useRef<DesktopAreaId>(activeDesktopId);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    downloadFaqs[0].id,
  );

  const activeDesktopArea =
    desktopPreviewAreas.find((item) => item.id === activeDesktopId) ??
    desktopPreviewAreas[0];

  /* Above-the-fold entrance for Hero */
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-download-hero]', {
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

  /* Per-section ScrollTrigger reveals below hero */
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>('section:not(.download-hero)'),
    );
    const cleanups = sections.map((sec) =>
      animateStaggeredReveal(sec, '[data-download-reveal]', sec),
    );

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  /* Restrained panel transition inside conceptual desktop preview */
  useEffect(() => {
    if (prevDesktopRef.current === activeDesktopId) {
      return;
    }
    prevDesktopRef.current = activeDesktopId;
    const panel = desktopPanelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeDesktopId]);

  const scrollToPlatforms = () => {
    const el = document.getElementById('download-platforms');
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const ActiveDesktopIcon = DESKTOP_ICONS[activeDesktopArea.id];

  return (
    <div ref={pageRef} className="download-page">
      {/* 1. Download Hero */}
      <section
        ref={heroRef}
        className="download-hero"
        aria-labelledby="download-hero-heading"
      >
        <Container className="download-hero__inner">
          <div className="download-hero__grid">
            <div className="download-hero__content" data-download-hero>
              <div className="download-hero__status-pill">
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

              <p className="download-hero__notice">
                {downloadHeroData.statusNotice}
              </p>

              <div className="download-hero__actions">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={18} strokeWidth={1.75} />}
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

            <aside
              className="download-hero__client surface-obsidian"
              aria-label="FOSTER Desktop release status overview"
              data-download-hero
            >
              <div className="download-client__top">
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
                <span className="download-client__badge">In development</span>
              </div>

              <div className="download-client__meta-list">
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

              <div className="download-client__footer">
                <Logo variant="light" size="sm" alt="" />
                <span>{siteConfig.tagline}</span>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* 2. Platform Availability */}
      <section
        id="download-platforms"
        className="download-platforms surface-subtle"
        aria-labelledby="download-platforms-heading"
      >
        <Container className="download-section__inner">
          <div className="download-section__header" data-download-reveal>
            <SectionHeading
              id="download-platforms-heading"
              eyebrow="Platform Availability"
              title="Planned desktop availability."
              description="Active download links appear only once an installer build has been completed, verified, and cleared for public distribution."
            />
          </div>

          <div className="download-platforms__grid">
            {platformAvailabilityList.map((platform) => (
              <article
                key={platform.id}
                className={`platform-card ${
                  platform.isPrimaryTarget ? 'platform-card--primary surface-obsidian' : ''
                }`}
                data-download-reveal
              >
                <div className="platform-card__top">
                  <Monitor size={20} strokeWidth={1.75} aria-hidden="true" />
                  <span
                    className={`platform-card__badge ${
                      platform.isPrimaryTarget ? 'is-primary' : ''
                    }`}
                  >
                    {platform.badge}
                  </span>
                </div>

                <h3 className="platform-card__name">{platform.name}</h3>
                <p className="platform-card__priority">
                  {platform.priorityLabel}
                </p>
                <p className="platform-card__summary">{platform.summary}</p>
                <p className="platform-card__detail">{platform.statusDetail}</p>

                {platform.isPrimaryTarget ? (
                  <div className="platform-card__action">
                    <Link
                      to={siteConfig.routes.contact}
                      className="platform-card__link"
                    >
                      <span>Inquire via Contact page</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Desktop Experience Preview */}
      <section
        className="download-preview"
        aria-labelledby="download-preview-heading"
      >
        <Container className="download-section__inner">
          <div className="download-preview__top" data-download-reveal>
            <SectionHeading
              id="download-preview-heading"
              eyebrow="Desktop Experience Preview"
              title="Inside the planned FOSTER environment."
              description="Inspect the six areas planned for the unified desktop workspace. Everything shown below is a conceptual architecture preview—not a functioning desktop application."
            />
            <span className="download-conceptual-pill">
              Conceptual preview · Interface in development
            </span>
          </div>

          <div className="download-desktop-shell" data-download-reveal>
            <div className="download-desktop-shell__chrome">
              <div className="download-desktop-shell__brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="download-desktop-shell__symbol"
                />
                <span>FOSTER Desktop — Conceptual Architecture Preview</span>
              </div>
              <span className="download-desktop-shell__tag">
                Not a live desktop binary
              </span>
            </div>

            <div className="download-desktop-shell__body">
              <div
                className="download-desktop-shell__nav"
                role="tablist"
                aria-label="Planned desktop capabilities"
              >
                {desktopPreviewAreas.map((area, index) => {
                  const Icon = DESKTOP_ICONS[area.id];
                  const isSelected = area.id === activeDesktopId;
                  return (
                    <button
                      key={area.id}
                      id={`desktop-area-tab-${area.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="download-desktop-panel"
                      tabIndex={isSelected ? 0 : -1}
                      className={`download-area-tab ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setActiveDesktopId(area.id)}
                      onKeyDown={(e) =>
                        handleTabListKeyDown(
                          e,
                          desktopPreviewAreas,
                          index,
                          'desktop-area-tab-',
                          setActiveDesktopId,
                        )
                      }
                    >
                      <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>{area.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                ref={desktopPanelRef}
                id="download-desktop-panel"
                role="tabpanel"
                aria-labelledby={`desktop-area-tab-${activeDesktopArea.id}`}
                className="download-desktop-shell__canvas"
              >
                <div className="download-desktop-shell__canvas-head">
                  <div className="download-desktop-shell__title-wrap">
                    <span
                      className="download-desktop-shell__icon"
                      aria-hidden="true"
                    >
                      <ActiveDesktopIcon size={16} strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="download-desktop-shell__eyebrow">
                        {activeDesktopArea.eyebrow}
                      </p>
                      <h3 className="download-desktop-shell__title">
                        {activeDesktopArea.title}
                      </h3>
                    </div>
                  </div>
                  <Link
                    to={activeDesktopArea.exploreHash}
                    className="download-desktop-shell__jump"
                  >
                    <span>Homepage preview</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <p className="download-desktop-shell__desc">
                  {activeDesktopArea.description}
                </p>

                <ul className="download-desktop-shell__items">
                  {activeDesktopArea.sampleItems.map((item) => (
                    <li key={item.label} className="download-desktop-item">
                      <div>
                        <p className="download-desktop-item__name">
                          {item.label}
                        </p>
                        <p className="download-desktop-item__meta">
                          {item.meta}
                        </p>
                      </div>
                      <span className="download-desktop-item__tag">
                        {item.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Why Desktop? */}
      <section
        className="download-benefits surface-subtle"
        aria-labelledby="download-benefits-heading"
      >
        <Container className="download-section__inner">
          <div className="download-benefits__grid">
            <div className="download-benefits__header" data-download-reveal>
              <SectionHeading
                id="download-benefits-heading"
                eyebrow="Why Desktop?"
                title="Built as a dedicated workspace."
                description="FOSTER prioritizes a dedicated desktop client so communication and structured collaboration stay calm and intentional throughout daily work."
              />
            </div>

            <ol className="download-benefits__list" data-download-reveal>
              {desktopBenefits.map((benefit) => (
                <li key={benefit.index} className="download-benefit-row">
                  <span className="download-benefit-row__index">
                    {benefit.index}
                  </span>
                  <div className="download-benefit-row__body">
                    <h3 className="download-benefit-row__title">
                      {benefit.title}
                    </h3>
                    <p className="download-benefit-row__desc">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 5. Getting Started (Intended Future Onboarding Flow) */}
      <section
        className="download-onboarding"
        aria-labelledby="download-onboarding-heading"
      >
        <Container className="download-section__inner">
          <div className="download-preview__top" data-download-reveal>
            <SectionHeading
              id="download-onboarding-heading"
              eyebrow="Getting Started"
              title="Intended desktop onboarding flow."
              description="Once public installers are released, setting up FOSTER Desktop is designed to follow five straightforward steps."
            />
            <span className="download-conceptual-pill">
              Intended flow · Pending public release
            </span>
          </div>

          <ol className="download-onboarding__steps">
            {intendedOnboardingSteps.map((step) => (
              <li
                key={step.step}
                className="download-step-card"
                data-download-reveal
              >
                <span className="download-step-card__num">{step.step}</span>
                <h3 className="download-step-card__title">{step.title}</h3>
                <p className="download-step-card__detail">{step.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 6. FAQ Section */}
      <section
        className="download-faq surface-subtle"
        aria-labelledby="download-faq-heading"
      >
        <Container className="download-section__inner">
          <div className="download-faq__grid">
            <div className="download-faq__header" data-download-reveal>
              <SectionHeading
                id="download-faq-heading"
                eyebrow="Questions & Answers"
                title="Honest answers about availability."
                description="Everything currently confirmed regarding FOSTER Desktop platforms, release timing, and organizational direction."
              />
            </div>

            <div className="download-faq__list" data-download-reveal>
              {downloadFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const answerId = `download-faq-answer-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`download-faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      id={`download-faq-btn-${faq.id}`}
                      type="button"
                      className="download-faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => handleToggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.75}
                        className="download-faq-item__chevron"
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <div
                        id={answerId}
                        role="region"
                        aria-labelledby={`download-faq-btn-${faq.id}`}
                        className="download-faq-item__answer"
                      >
                        <p>{faq.answer}</p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Final CTA */}
      <section
        className="download-cta"
        aria-labelledby="download-cta-heading"
      >
        <Container>
          <div
            className="download-cta__banner surface-obsidian"
            data-download-reveal
          >
            <div className="download-cta__content">
              <SectionHeading
                id="download-cta-heading"
                eyebrow={downloadClosingCta.eyebrow}
                title={downloadClosingCta.title}
                description={downloadClosingCta.description}
                inverse
              />

              <div className="download-cta__actions">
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
                  Contact FOSTER Team
                </Button>
              </div>
            </div>

            <div className="download-cta__mark">
              <Logo variant="app-icon-inverse" size="lg" alt="" />
              <span className="download-cta__tagline">
                {siteConfig.tagline}
              </span>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
