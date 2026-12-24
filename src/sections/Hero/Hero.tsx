import { useEffect, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  Hash,
  Lock,
  MessageSquare,
  Search,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { Logo } from '../../components/Logo/Logo';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import './Hero.css';

const WORKSPACE_NAV = [
  { id: 'communication', label: 'Channels', icon: MessageSquare, active: true },
  { id: 'collaboration', label: 'Spaces', icon: FolderKanban, active: false },
  { id: 'meetings', label: 'Meetings', icon: Video, active: false },
  { id: 'security', label: 'Security', icon: ShieldCheck, active: false },
] as const;

const WORKSPACE_CHANNELS = [
  { name: 'product-launch', active: true },
  { name: 'engineering-sync', active: false },
  { name: 'design-review', active: false },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const securityLayerRef = useRef<HTMLDivElement>(null);
  const meetingLayerRef = useRef<HTMLDivElement>(null);

  /* Smooth entrance choreography */
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
      });

      timeline
        .from('[data-hero-reveal="eyebrow"]', {
          opacity: 0,
          y: 8,
          duration: 0.36,
        })
        .from(
          '[data-hero-reveal="heading"]',
          {
            opacity: 0,
            y: 14,
            duration: 0.48,
            ease: 'power4.out',
          },
          '-=0.22',
        )
        .from(
          '[data-hero-reveal="actions"]',
          {
            opacity: 0,
            y: 10,
            duration: 0.38,
          },
          '-=0.3',
        )
        .from(
          '[data-hero-reveal="stage"]',
          {
            opacity: 0,
            y: 18,
            scale: 0.99,
            duration: 0.54,
          },
          '-=0.24',
        )
        .from(
          '[data-hero-reveal="layer"]',
          {
            opacity: 0,
            y: 16,
            duration: 0.44,
            stagger: 0.1,
          },
          '-=0.32',
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* Cursor-reactive grid illumination & subtle midground/foreground parallax */
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const workspaceEl = workspaceRef.current;
    const securityEl = securityLayerRef.current;
    const meetingEl = meetingLayerRef.current;

    if (
      !sectionEl ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let frameId: number | null = null;
    let latestSectionX = 0;
    let latestSectionY = 0;

    const handleSectionPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = sectionEl.getBoundingClientRect();
      latestSectionX = event.clientX - rect.left;
      latestSectionY = event.clientY - rect.top;

      if (frameId === null) {
        frameId = window.requestAnimationFrame(() => {
          sectionEl.style.setProperty('--hero-cursor-x', `${latestSectionX}px`);
          sectionEl.style.setProperty('--hero-cursor-y', `${latestSectionY}px`);
          sectionEl.style.setProperty('--hero-cursor-active', '1');
          frameId = null;
        });
      }
    };

    const handleSectionPointerLeave = () => {
      sectionEl.style.setProperty('--hero-cursor-active', '0');
    };

    sectionEl.addEventListener('pointermove', handleSectionPointerMove);
    sectionEl.addEventListener('pointerleave', handleSectionPointerLeave);

    const desktopMedia = window.matchMedia('(min-width: 1100px)');
    let cleanupParallax: (() => void) | null = null;

    const setupParallax = () => {
      cleanupParallax?.();
      cleanupParallax = null;

      if (
        !desktopMedia.matches ||
        !stageEl ||
        !workspaceEl ||
        !securityEl ||
        !meetingEl
      ) {
        return;
      }

      const moveWorkspaceX = gsap.quickTo(workspaceEl, 'x', {
        duration: 0.75,
        ease: 'power3.out',
      });
      const moveWorkspaceY = gsap.quickTo(workspaceEl, 'y', {
        duration: 0.75,
        ease: 'power3.out',
      });
      const moveSecurityX = gsap.quickTo(securityEl, 'x', {
        duration: 0.6,
        ease: 'power3.out',
      });
      const moveSecurityY = gsap.quickTo(securityEl, 'y', {
        duration: 0.6,
        ease: 'power3.out',
      });
      const moveMeetingX = gsap.quickTo(meetingEl, 'x', {
        duration: 0.52,
        ease: 'power3.out',
      });
      const moveMeetingY = gsap.quickTo(meetingEl, 'y', {
        duration: 0.52,
        ease: 'power3.out',
      });

      const handleStagePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const rect = stageEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const normX = (event.clientX - rect.left) / rect.width - 0.5;
        const normY = (event.clientY - rect.top) / rect.height - 0.5;

        moveWorkspaceX(normX * -3);
        moveWorkspaceY(normY * -2.5);
        moveSecurityX(normX * 7);
        moveSecurityY(normY * 5);
        moveMeetingX(normX * 10);
        moveMeetingY(normY * 7);
      };

      const handleStagePointerLeave = () => {
        moveWorkspaceX(0);
        moveWorkspaceY(0);
        moveSecurityX(0);
        moveSecurityY(0);
        moveMeetingX(0);
        moveMeetingY(0);
      };

      stageEl.addEventListener('pointermove', handleStagePointerMove);
      stageEl.addEventListener('pointerleave', handleStagePointerLeave);

      cleanupParallax = () => {
        stageEl.removeEventListener('pointermove', handleStagePointerMove);
        stageEl.removeEventListener('pointerleave', handleStagePointerLeave);
        gsap.set([workspaceEl, securityEl, meetingEl], {
          clearProps: 'transform',
        });
      };
    };

    setupParallax();
    desktopMedia.addEventListener('change', setupParallax);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      sectionEl.removeEventListener('pointermove', handleSectionPointerMove);
      sectionEl.removeEventListener('pointerleave', handleSectionPointerLeave);
      sectionEl.style.removeProperty('--hero-cursor-active');
      desktopMedia.removeEventListener('change', setupParallax);
      cleanupParallax?.();
    };
  }, []);

  const handleEcosystemClick = (event?: ReactMouseEvent<HTMLElement>) => {
    const ecosystemEl = document.getElementById('ecosystem');
    if (!ecosystemEl) {
      return;
    }

    event?.preventDefault();
    ecosystemEl.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });

    if (window.location.hash !== '#ecosystem') {
      window.history.replaceState(
        null,
        '',
        `${siteConfig.routes.home}#ecosystem`,
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      aria-labelledby="hero-heading"
    >
      <div className="hero-section__backdrop" aria-hidden="true">
        <div className="hero-section__backdrop-grid" />
        <div className="hero-section__backdrop-cursor" />
      </div>

      <Container className="hero-section__inner">
        <div className="hero-section__header">
          <div className="hero-section__brand-pill" data-hero-reveal="eyebrow">
            <Logo
              variant="symbol"
              size="sm"
              alt=""
              className="hero-section__pill-symbol"
            />
            <span className="hero-section__pill-divider" aria-hidden="true" />
            <span className="hero-section__tagline">{siteConfig.tagline}</span>
          </div>

          <div className="hero-section__heading-wrap" data-hero-reveal="heading">
            <SectionHeading
              id="hero-heading"
              headingAs="h1"
              titleSize="display"
              align="center"
              title="One place for teams to work better together."
              description="FOSTER brings team conversations, shared collaboration, purposeful meetings, and daily progress into one calm desktop environment."
            />
          </div>

          <div className="hero-section__actions" data-hero-reveal="actions">
            <Button
              to={siteConfig.routes.products}
              variant="primary"
              size="lg"
              icon={
                <ArrowRight
                  size={18}
                  strokeWidth={1.75}
                  className="hero-section__cta-arrow"
                />
              }
              iconPosition="right"
            >
              Explore FOSTER
            </Button>
            <Button
              to={`${siteConfig.routes.home}#ecosystem`}
              variant="secondary"
              size="lg"
              onClick={handleEcosystemClick}
            >
              Discover the ecosystem
            </Button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="hero-stage"
          role="img"
          aria-label="Conceptual preview of the FOSTER desktop workspace showing team channels, shared project context, linked action items, active meeting agenda, and workspace governance."
          data-hero-reveal="stage"
        >
          <div
            ref={workspaceRef}
            className="hero-workspace"
            aria-hidden="true"
          >
            <div className="hero-workspace__chrome">
              <div className="hero-workspace__chrome-brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="hero-workspace__chrome-symbol"
                />
                <span className="hero-workspace__chrome-title">
                  FOSTER Desktop
                </span>
              </div>

              <div className="hero-workspace__search">
                <Search size={14} strokeWidth={1.75} />
                <span>Search channels, spaces, and decisions</span>
              </div>

              <div className="hero-workspace__chrome-status">
                <span className="hero-workspace__status-dot" />
                <span>Workspace active</span>
              </div>
            </div>

            <div className="hero-workspace__body">
              <aside className="hero-workspace__sidebar">
                <div className="hero-workspace__nav-group">
                  <p className="hero-workspace__sidebar-label">Ecosystem</p>
                  <ul className="hero-workspace__nav-list">
                    {WORKSPACE_NAV.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.id}
                          className={`hero-workspace__nav-item ${
                            item.active ? 'is-active' : ''
                          }`}
                        >
                          <Icon size={15} strokeWidth={1.75} />
                          <span>{item.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="hero-workspace__nav-group">
                  <p className="hero-workspace__sidebar-label">Channels</p>
                  <ul className="hero-workspace__channel-list">
                    {WORKSPACE_CHANNELS.map((channel) => (
                      <li
                        key={channel.name}
                        className={`hero-workspace__channel-item ${
                          channel.active ? 'is-active' : ''
                        }`}
                      >
                        <Hash size={14} strokeWidth={1.75} />
                        <span>{channel.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              <div className="hero-workspace__canvas">
                <div className="hero-workspace__canvas-header">
                  <div className="hero-workspace__channel-heading">
                    <Hash size={16} strokeWidth={2} />
                    <span>product-launch</span>
                  </div>
                  <span className="hero-workspace__channel-meta">
                    Shared space • 12 members
                  </span>
                </div>

                <div className="hero-workspace__thread">
                  <div className="hero-workspace__message">
                    <div className="hero-workspace__avatar">AL</div>
                    <div className="hero-workspace__message-body">
                      <div className="hero-workspace__message-meta">
                        <span className="hero-workspace__author">
                          Amira Lin
                        </span>
                        <span className="hero-workspace__time">09:40</span>
                      </div>
                      <p className="hero-workspace__message-text">
                        Desktop build notes and onboarding spaces are organized
                        for cross-team review before Friday release.
                      </p>
                    </div>
                  </div>

                  <div className="hero-workspace__action-card">
                    <div className="hero-workspace__action-top">
                      <span className="hero-workspace__action-tag">
                        Productivity • Action item
                      </span>
                      <span className="hero-workspace__action-status">
                        Aligned
                      </span>
                    </div>
                    <p className="hero-workspace__action-title">
                      Confirm desktop deployment checklist across teams
                    </p>
                    <p className="hero-workspace__action-meta">
                      Linked directly to #product-launch • Updated 14m ago
                    </p>
                  </div>

                  <div className="hero-workspace__message">
                    <div className="hero-workspace__avatar hero-workspace__avatar--muted">
                      MK
                    </div>
                    <div className="hero-workspace__message-body">
                      <div className="hero-workspace__message-meta">
                        <span className="hero-workspace__author">
                          Marcus K.
                        </span>
                        <span className="hero-workspace__time">09:52</span>
                      </div>
                      <p className="hero-workspace__message-text">
                        Moving to live alignment session with engineering and
                        security leads — shared notes are attached.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="hero-workspace__composer">
                  <span className="hero-workspace__composer-input">
                    <span>Write an update to #product-launch</span>
                    <span className="hero-workspace__caret" />
                  </span>
                  <span className="hero-workspace__composer-badge">
                    Enter to post
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-stage__layers" aria-hidden="true">
            <div className="hero-layer-reveal" data-hero-reveal="layer">
              <div
                ref={securityLayerRef}
                className="hero-layer hero-layer--security"
              >
                <div className="hero-layer__header">
                  <span className="hero-layer__eyebrow">Security</span>
                  <Lock size={14} strokeWidth={1.75} />
                </div>
                <p className="hero-layer__title">
                  Role-based workspace governance
                </p>
                <ul className="hero-layer__checklist">
                  <li>
                    <CheckCircle2 size={14} strokeWidth={1.75} />
                    <span>Organizational access controls</span>
                  </li>
                  <li>
                    <CheckCircle2 size={14} strokeWidth={1.75} />
                    <span>Verified workspace audit clarity</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="hero-layer-reveal" data-hero-reveal="layer">
              <div
                ref={meetingLayerRef}
                className="hero-layer hero-layer--meeting"
              >
                <div className="hero-layer__header">
                  <span className="hero-layer__eyebrow">Meetings</span>
                  <span className="hero-layer__live">
                    <span className="hero-layer__live-dot" />
                    Live session
                  </span>
                </div>
                <p className="hero-layer__title">Release Cadence Alignment</p>
                <p className="hero-layer__summary">
                  Instant team call from #product-launch with shared agenda and
                  follow-up notes.
                </p>
                <div className="hero-layer__participants">
                  <div className="hero-layer__avatars">
                    <span>AL</span>
                    <span>MK</span>
                    <span>NR</span>
                  </div>
                  <span className="hero-layer__count">Audio &amp; video</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
