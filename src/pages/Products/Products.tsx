import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckSquare,
  FolderKanban,
  MessageSquare,
  Monitor,
  ShieldCheck,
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
  audienceProfiles,
  connectedEcosystemNodes,
  productsCapabilities,
  productsClosingCta,
  productsHeroData,
} from './productsPageData';
import type {
  ConnectedNodeId,
  ProductsCapabilityId,
} from './productsPageData';
import './Products.css';

const CAPABILITY_ICONS: Record<ProductsCapabilityId, typeof MessageSquare> = {
  communication: MessageSquare,
  collaboration: FolderKanban,
  meetings: Video,
  productivity: CheckSquare,
  security: ShieldCheck,
};

export function Products() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeNodeId, setActiveNodeId] =
    useState<ConnectedNodeId>('conversations');
  const prevNodeRef = useRef<ConnectedNodeId>(activeNodeId);

  const activeNode =
    connectedEcosystemNodes.find((n) => n.id === activeNodeId) ??
    connectedEcosystemNodes[0];

  /* Subtle above-the-fold entrance for Products hero */
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-products-hero]', {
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

  /* Scroll-triggered reveals scoped cleanly per section */
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const sections = Array.from(
      root.querySelectorAll<HTMLElement>('section:not(.products-hero)'),
    );
    const cleanups = sections.map((sec) =>
      animateStaggeredReveal(sec, '[data-products-reveal]', sec),
    );
    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  /* Subtle fade transition when selecting Connected Ecosystem nodes */
  useEffect(() => {
    if (prevNodeRef.current === activeNodeId) {
      return;
    }
    prevNodeRef.current = activeNodeId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeNodeId]);

  const scrollToCapabilities = () => {
    const target = document.getElementById('products-capabilities');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <div ref={pageRef} className="products-page">
      {/* 1. Products Hero */}
      <section
        ref={heroRef}
        className="products-hero"
        aria-labelledby="products-hero-heading"
      >
        <Container className="products-hero__inner">
          <div className="products-hero__grid">
            <div className="products-hero__content" data-products-hero>
              <SectionHeading
                id="products-hero-heading"
                eyebrow={productsHeroData.eyebrow}
                headingAs="h1"
                titleSize="display"
                title={productsHeroData.title}
                description={productsHeroData.description}
              />

              <div className="products-hero__actions">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={18} strokeWidth={1.75} />}
                  iconPosition="right"
                  onClick={scrollToCapabilities}
                >
                  Explore Capabilities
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
              className="products-hero__blueprint surface-obsidian"
              aria-label="FOSTER platform index"
              data-products-hero
            >
              <div className="products-blueprint__head">
                <div className="products-blueprint__brand">
                  <Logo
                    variant="symbol-white"
                    size="sm"
                    alt=""
                    className="products-blueprint__symbol"
                  />
                  <span>FOSTER Ecosystem Index</span>
                </div>
                <span className="products-blueprint__tag">
                  5 Core Modules
                </span>
              </div>

              <ul className="products-blueprint__list">
                {productsCapabilities.map((item) => (
                  <li key={item.id} className="products-blueprint__item">
                    <a
                      href={`#capability-${item.id}`}
                      className="products-blueprint__link"
                    >
                      <span className="products-blueprint__index">
                        {item.index}
                      </span>
                      <span className="products-blueprint__name">
                        {item.name}
                      </span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <p className="products-blueprint__note">
                {productsHeroData.architectureNote}
              </p>
            </aside>
          </div>
        </Container>
      </section>

      {/* 2. Product Ecosystem Overview (5 Capabilities) */}
      <section
        id="products-capabilities"
        className="products-capabilities surface-subtle"
        aria-labelledby="products-capabilities-heading"
      >
        <Container className="products-section__inner">
          <div className="products-section__header" data-products-reveal>
            <SectionHeading
              id="products-capabilities-heading"
              eyebrow="Core Capabilities"
              title="Five pillars designed as one system."
              description="Each module serves a clear everyday purpose while preserving shared context across the wider workspace."
            />
          </div>

          <div className="products-capabilities__grid">
            {productsCapabilities.map((cap) => {
              const Icon = CAPABILITY_ICONS[cap.id];
              const isDarkSurface =
                cap.surfaceTone === 'dark' || cap.surfaceTone === 'obsidian';

              return (
                <article
                  key={cap.id}
                  id={`capability-${cap.id}`}
                  className={`cap-card cap-card--${cap.id} cap-card--tone-${cap.surfaceTone} ${
                    isDarkSurface ? 'surface-obsidian' : ''
                  }`}
                  data-products-reveal
                >
                  <div className="cap-card__main">
                    <div className="cap-card__top">
                      <span className="cap-card__index">{cap.index}</span>
                      <span className="cap-card__icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={1.75} />
                      </span>
                    </div>

                    <h3 className="cap-card__title">{cap.name}</h3>
                    <p className="cap-card__summary">{cap.summary}</p>
                    <p className="cap-card__role">{cap.ecosystemRole}</p>

                    <ul className="cap-card__highlights">
                      {cap.keyElements.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <Link to={cap.homeHash} className="cap-card__link">
                      <span>{cap.homeLinkLabel}</span>
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>

                  <div
                    className="cap-preview"
                    aria-label={`${cap.name} conceptual preview`}
                  >
                    <p className="cap-preview__label">{cap.previewLabel}</p>
                    <ul className="cap-preview__rows">
                      {cap.previewRows.map((row) => (
                        <li key={row.label} className="cap-preview__row">
                          <span className="cap-preview__row-name">
                            {row.label}
                          </span>
                          <span className="cap-preview__row-tag">
                            {row.tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Connected Ecosystem Section */}
      <section
        className="products-connected"
        aria-labelledby="products-connected-heading"
      >
        <Container className="products-section__inner">
          <div className="products-section__header" data-products-reveal>
            <SectionHeading
              id="products-connected-heading"
              eyebrow="Connected Experience"
              title="One workspace. Connected ways of working."
              description="Inspect how work flows seamlessly across conversations, shared spaces, live sessions, tasks, and organized documents."
            />
          </div>

          <div
            className="products-flow__tablist"
            role="tablist"
            aria-label="Connected ecosystem workflow stages"
            data-products-reveal
          >
            {connectedEcosystemNodes.map((node, index) => {
              const isSelected = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  id={`connected-node-${node.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="products-connected-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`products-flow-tab ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => setActiveNodeId(node.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      connectedEcosystemNodes,
                      index,
                      'connected-node-',
                      setActiveNodeId,
                    )
                  }
                >
                  <div className="products-flow-tab__top">
                    <span className="products-flow-tab__step">{node.step}</span>
                    {index < connectedEcosystemNodes.length - 1 ? (
                      <ArrowRight
                        size={14}
                        strokeWidth={1.75}
                        className="products-flow-tab__arrow"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <span className="products-flow-tab__label">{node.label}</span>
                  <span className="products-flow-tab__desc">
                    {node.shortDesc}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            ref={panelRef}
            id="products-connected-panel"
            role="tabpanel"
            aria-labelledby={`connected-node-${activeNode.id}`}
            className="products-connected__panel surface-obsidian"
            data-products-reveal
          >
            <div className="products-connected__panel-head">
              <div>
                <p className="products-connected__eyebrow">
                  Stage {activeNode.step} · Connected Context
                </p>
                <h3 className="products-connected__title">{activeNode.label}</h3>
              </div>
              <Link to={activeNode.homeHash} className="products-connected__jump">
                <span>See live interactive preview</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="products-connected__columns">
              <div className="products-connected__col">
                <p className="products-connected__col-label">Receives From</p>
                <p className="products-connected__col-text">
                  {activeNode.receivesFrom}
                </p>
              </div>
              <div className="products-connected__col products-connected__col--center">
                <p className="products-connected__col-label">In This Stage</p>
                <p className="products-connected__col-text">
                  {activeNode.happensHere}
                </p>
              </div>
              <div className="products-connected__col">
                <p className="products-connected__col-label">Feeds Into</p>
                <p className="products-connected__col-text">
                  {activeNode.connectsTo}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Built for Different Teams */}
      <section
        className="products-audiences surface-subtle"
        aria-labelledby="products-audiences-heading"
      >
        <Container className="products-section__inner">
          <div className="products-section__header" data-products-reveal>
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
                <h3 className="audience-card__name">{profile.audience}</h3>
                <p className="audience-card__headline">{profile.headline}</p>
                <p className="audience-card__desc">{profile.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Final Closing CTA */}
      <section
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
              <Logo variant="tagline-light" size="md" alt="" />
              <p className="products-cta__availability">
                <Monitor size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{productsClosingCta.availabilityNote}</span>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
