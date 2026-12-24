import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  animateStaggeredReveal,
  prefersReducedMotion,
} from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { Logo } from '../../components/Logo/Logo';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import {
  aboutClosingCta,
  aboutEcosystemContributions,
  aboutHeroData,
  aboutMissionData,
  aboutPrinciplesList,
  aboutStoryData,
  aboutVisionData,
} from './aboutPageData';
import './About.css';

export function About() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  /* Subtle above-the-fold entrance for About hero */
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

  /* Per-section ScrollTrigger choreography below hero */
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>('section:not(.about-hero)'),
    );
    const cleanups = sections.map((sec) =>
      animateStaggeredReveal(sec, '[data-about-reveal]', sec),
    );

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={pageRef} className="about-page">
      {/* 1. About Hero — Brand Introduction */}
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

            <div
              className="about-hero__brand-card surface-obsidian"
              data-about-hero
            >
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

      {/* 2. Our Story */}
      <section
        className="about-story surface-subtle"
        aria-labelledby="about-story-heading"
      >
        <Container className="about-section__inner">
          <div className="about-story__grid">
            <div className="about-story__header" data-about-reveal>
              <SectionHeading
                id="about-story-heading"
                eyebrow={aboutStoryData.eyebrow}
                title={aboutStoryData.title}
              />
            </div>

            <div className="about-story__narrative" data-about-reveal>
              <p className="about-story__lead">{aboutStoryData.leadParagraph}</p>
              <p className="about-story__body">
                {aboutStoryData.supportingParagraph}
              </p>

              <div className="about-story__contrasts">
                {aboutStoryData.contrasts.map((item) => (
                  <div key={item.label} className="about-contrast-card">
                    <span className="about-contrast-card__label">
                      {item.label}
                    </span>
                    <p className="about-contrast-card__text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Our Mission */}
      <section
        className="about-mission"
        aria-labelledby="about-mission-heading"
      >
        <Container className="about-section__inner">
          <div className="about-section__header" data-about-reveal>
            <SectionHeading
              id="about-mission-heading"
              eyebrow={aboutMissionData.eyebrow}
              title={aboutMissionData.title}
              description={aboutMissionData.description}
            />
          </div>

          <div className="about-mission__grid">
            {aboutMissionData.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="about-mission-card"
                data-about-reveal
              >
                <span className="about-mission-card__index">
                  {pillar.index}
                </span>
                <h3 className="about-mission-card__title">{pillar.title}</h3>
                <p className="about-mission-card__statement">
                  {pillar.statement}
                </p>
                <p className="about-mission-card__detail">{pillar.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Our Vision */}
      <section
        className="about-vision surface-obsidian"
        aria-labelledby="about-vision-heading"
      >
        <Container className="about-section__inner">
          <div className="about-vision__grid">
            <div className="about-vision__narrative" data-about-reveal>
              <SectionHeading
                id="about-vision-heading"
                eyebrow={aboutVisionData.eyebrow}
                title={aboutVisionData.title}
                inverse
              />
              {aboutVisionData.paragraphs.map((text) => (
                <p key={text} className="about-vision__paragraph">
                  {text}
                </p>
              ))}
            </div>

            <aside className="about-vision__stage-card" data-about-reveal>
              <p className="about-vision__stage-eyebrow">
                {aboutVisionData.stageCardEyebrow}
              </p>
              <p className="about-vision__stage-text">
                {aboutVisionData.stageCardText}
              </p>
              <Link to={siteConfig.routes.products} className="about-vision__link">
                <span>Review planned platform architecture</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      {/* 5. Our Principles */}
      <section
        className="about-principles"
        aria-labelledby="about-principles-heading"
      >
        <Container className="about-section__inner">
          <div className="about-principles__grid">
            <div className="about-principles__header" data-about-reveal>
              <SectionHeading
                id="about-principles-heading"
                eyebrow="Our Principles"
                title="Values behind the design."
                description="Five clear commitments guiding how FOSTER structures product craft, teamwork, and trust."
              />
            </div>

            <ol className="about-principles__list" data-about-reveal>
              {aboutPrinciplesList.map((item) => (
                <li key={item.index} className="about-principle-row">
                  <span className="about-principle-row__index">
                    {item.index}
                  </span>
                  <div className="about-principle-row__body">
                    <h3 className="about-principle-row__title">{item.title}</h3>
                    <p className="about-principle-row__desc">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 6. The FOSTER Ecosystem */}
      <section
        className="about-ecosystem surface-subtle"
        aria-labelledby="about-ecosystem-heading"
      >
        <Container className="about-section__inner">
          <div className="about-ecosystem__top" data-about-reveal>
            <SectionHeading
              id="about-ecosystem-heading"
              eyebrow="The FOSTER Ecosystem"
              title="Five connected pillars in development."
              description="Each planned module reinforces the others—bringing daily communication and structured work closer together inside one environment."
            />
            <div className="about-ecosystem__action">
              <Button
                to={siteConfig.routes.products}
                variant="outline"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore Products Overview
              </Button>
            </div>
          </div>

          <ul className="about-ecosystem__list">
            {aboutEcosystemContributions.map((item) => (
              <li
                key={item.id}
                className="about-ecosystem-row"
                data-about-reveal
              >
                <span className="about-ecosystem-row__index">{item.index}</span>
                <div className="about-ecosystem-row__main">
                  <div className="about-ecosystem-row__title-row">
                    <h3 className="about-ecosystem-row__name">{item.name}</h3>
                    <span className="about-ecosystem-row__badge">
                      Planned capability
                    </span>
                  </div>
                  <p className="about-ecosystem-row__desc">
                    {item.contribution}
                  </p>
                </div>
                <Link to={item.homeHash} className="about-ecosystem-row__link">
                  <span>View showcase</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 7. Closing CTA */}
      <section
        className="about-cta"
        aria-labelledby="about-cta-heading"
      >
        <Container>
          <div className="about-cta__banner surface-obsidian" data-about-reveal>
            <div className="about-cta__content">
              <SectionHeading
                id="about-cta-heading"
                eyebrow={aboutClosingCta.eyebrow}
                title={aboutClosingCta.title}
                description={aboutClosingCta.description}
                inverse
              />

              <div className="about-cta__actions">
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

            <div className="about-cta__mark">
              <Logo variant="symbol-white" size="md" alt="" />
              <span className="about-cta__tagline">{siteConfig.tagline}</span>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
