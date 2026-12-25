import { useEffect, useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  FileText,
  FolderKanban,
  Hash,
  MessageSquare,
  Mic,
  Users,
  Video,
} from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../components/TextMotion/TextMotion';
import {
  ecosystemAreas,
  ecosystemContextPillars,
  ecosystemFlowSteps,
  productEcosystemOverview,
} from '../../data/productData';
import type { EcosystemAreaId } from '../../data/productData';
import './ProductEcosystem.css';

function renderEcosystemPreview(id: EcosystemAreaId) {
  switch (id) {
    case 'communication':
      return (
        <div
          className="eco-preview eco-preview--communication"
          aria-hidden="true"
        >
          <div className="eco-preview__pane eco-preview__pane--list">
            <p className="eco-preview__pane-label">Inbox &amp; Channels</p>
            <ul className="eco-preview__rows">
              <li className="eco-preview__row is-active">
                <Hash size={13} strokeWidth={1.75} />
                <span>product-core</span>
                <span className="eco-preview__badge">Org</span>
              </li>
              <li className="eco-preview__row">
                <MessageSquare size={13} strokeWidth={1.75} />
                <span>Amira Lin</span>
                <span className="eco-preview__meta">Direct</span>
              </li>
              <li className="eco-preview__row">
                <Users size={13} strokeWidth={1.75} />
                <span>Design + Eng</span>
                <span className="eco-preview__meta">Group</span>
              </li>
              <li className="eco-preview__row">
                <MessageSquare size={13} strokeWidth={1.75} />
                <span>Partner intro</span>
                <span className="eco-preview__badge">Request</span>
              </li>
            </ul>
          </div>

          <div className="eco-preview__pane eco-preview__pane--thread">
            <div className="eco-preview__thread-head">
              <span># product-core</span>
              <span>Organization channel</span>
            </div>
            <p className="eco-preview__thread-msg">
              Desktop architecture notes are ready — thread updates sync
              directly into the release workspace.
            </p>
            <div className="eco-preview__bridge">
              <span>Connected to Workspace</span>
              <ArrowRight
                size={13}
                strokeWidth={1.75}
                className="eco-preview__bridge-arrow"
              />
            </div>
          </div>
        </div>
      );

    case 'collaboration':
      return (
        <div
          className="eco-preview eco-preview--collaboration"
          aria-hidden="true"
        >
          <div className="eco-preview__dark-head">
            <span className="eco-preview__meeting-title">
              <FolderKanban size={14} strokeWidth={1.75} />
              <span>Organization Workspaces</span>
            </span>
          </div>
          <ul className="eco-preview__tree">
            <li className="eco-preview__tree-item is-active">
              <div>
                <span className="eco-preview__tree-name">
                  Product &amp; Engineering
                </span>
                <span className="eco-preview__tree-sub">
                  Department • 3 active spaces
                </span>
              </div>
              <span className="eco-preview__pill">Team</span>
            </li>
            <li className="eco-preview__tree-item">
              <div>
                <span className="eco-preview__tree-name">
                  Desktop Release Hub
                </span>
                <span className="eco-preview__tree-sub">
                  Project coordination • Shared files
                </span>
              </div>
              <span className="eco-preview__pill">Space</span>
            </li>
            <li className="eco-preview__tree-item">
              <div>
                <span className="eco-preview__tree-name">
                  Cross-Team Alignment
                </span>
                <span className="eco-preview__tree-sub">
                  Group collaboration • Decisions
                </span>
              </div>
              <span className="eco-preview__pill">Group</span>
            </li>
          </ul>
        </div>
      );

    case 'meetings':
      return (
        <div className="eco-preview eco-preview--meetings" aria-hidden="true">
          <div className="eco-preview__dark-head">
            <span className="eco-preview__meeting-title">
              <Video size={14} strokeWidth={1.75} />
              <span>Team Sync</span>
            </span>
            <span className="eco-preview__pill">Voice &amp; Video</span>
          </div>
          <div className="eco-preview__tiles">
            <div className="eco-preview__tile is-speaking">
              <span className="eco-preview__tile-avatar">AL</span>
              <span className="eco-preview__tile-name">Amira L.</span>
              <span className="eco-preview__voice-bars">
                <span />
                <span />
                <span />
              </span>
            </div>
            <div className="eco-preview__tile">
              <span className="eco-preview__tile-avatar">MK</span>
              <span className="eco-preview__tile-name">Marcus K.</span>
            </div>
            <div className="eco-preview__tile">
              <span className="eco-preview__tile-avatar">SL</span>
              <span className="eco-preview__tile-name">Sora L.</span>
            </div>
            <div className="eco-preview__tile">
              <span className="eco-preview__tile-avatar">NR</span>
              <span className="eco-preview__tile-name">Nadia R.</span>
            </div>
          </div>
          <div className="eco-preview__meeting-foot">
            <span className="eco-preview__mic">
              <Mic size={13} strokeWidth={1.75} />
              <span>Agenda &amp; notes coordinated</span>
            </span>
          </div>
        </div>
      );

    case 'productivity':
      return (
        <div
          className="eco-preview eco-preview--productivity"
          aria-hidden="true"
        >
          <div className="eco-preview__pane">
            <p className="eco-preview__pane-label">Tasks &amp; Alerts</p>
            <ul className="eco-preview__tasks">
              <li className="eco-preview__task">
                <span className="eco-preview__check">
                  <Check size={11} strokeWidth={2.25} />
                </span>
                <div>
                  <span className="eco-preview__task-title">
                    Organize rollout milestones
                  </span>
                  <span className="eco-preview__task-meta">
                    Connected workflow • From Team Sync
                  </span>
                </div>
              </li>
              <li className="eco-preview__task">
                <span className="eco-preview__bell">
                  <Bell size={12} strokeWidth={1.75} />
                </span>
                <div>
                  <span className="eco-preview__task-title">
                    2 workspace updates in #product-core
                  </span>
                  <span className="eco-preview__task-meta">
                    Notification • Prioritized
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="eco-preview__pane">
            <p className="eco-preview__pane-label">Shared Files</p>
            <ul className="eco-preview__files">
              <li className="eco-preview__file">
                <FileText size={14} strokeWidth={1.75} />
                <div>
                  <span className="eco-preview__file-name">
                    Workspace-Architecture.pdf
                  </span>
                  <span className="eco-preview__file-meta">
                    Shared in Release Hub
                  </span>
                </div>
              </li>
              <li className="eco-preview__file">
                <FileText size={14} strokeWidth={1.75} />
                <div>
                  <span className="eco-preview__file-name">
                    Meeting-Follow-Ups.md
                  </span>
                  <span className="eco-preview__file-meta">
                    Synced to project tasks
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      );
  }
}

export function ProductEcosystem() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Staggered scroll reveal for intro, pillars, workflow bar, and individual cards */
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({
        defaults: {
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        scrollTrigger: {
          trigger: root,
          start: 'top 82%',
          once: true,
        },
      });

      introTl
        .from('[data-eco-reveal="pillar"]', {
          opacity: 0,
          y: 12,
          duration: 0.42,
          stagger: 0.07,
        })
        .from(
          '[data-eco-reveal="flow"]',
          {
            opacity: 0,
            y: 10,
            duration: 0.4,
          },
          '-=0.24',
        );

      const cards = gsap.utils.toArray<HTMLElement>('[data-eco-reveal="card"]');
      cards.forEach((card, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 22,
          duration: 0.54,
          delay: index % 2 === 1 ? 0.08 : 0,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* Cursor-reactive surface spotlight on ecosystem cards (fine pointer only) */
  useEffect(() => {
    const root = sectionRef.current;
    if (
      !root ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>('[data-eco-card]'),
    );
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      let frameId: number | null = null;
      let pointerX = 0;
      let pointerY = 0;

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        pointerX = event.clientX - rect.left;
        pointerY = event.clientY - rect.top;

        if (frameId === null) {
          frameId = window.requestAnimationFrame(() => {
            card.style.setProperty('--card-cursor-x', `${pointerX}px`);
            card.style.setProperty('--card-cursor-y', `${pointerY}px`);
            card.style.setProperty('--card-cursor-active', '1');
            frameId = null;
          });
        }
      };

      const handlePointerLeave = () => {
        card.style.setProperty('--card-cursor-active', '0');
      };

      card.addEventListener('pointermove', handlePointerMove);
      card.addEventListener('pointerleave', handlePointerLeave);

      cleanups.push(() => {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
        }
        card.removeEventListener('pointermove', handlePointerMove);
        card.removeEventListener('pointerleave', handlePointerLeave);
        card.style.removeProperty('--card-cursor-active');
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const handleAnchorJump = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    const el = document.getElementById(targetId);
    if (!el) {
      return;
    }

    event.preventDefault();
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });

    if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, '', `#${targetId}`);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="ecosystem"
      className="product-ecosystem-section"
      aria-labelledby="ecosystem-heading"
    >
      <Container className="product-ecosystem-section__inner">
        <div className="ecosystem-intro">
          <div className="ecosystem-intro__lead">
            <SectionHeading
              id="ecosystem-heading"
              eyebrow={productEcosystemOverview.eyebrow}
              title={productEcosystemOverview.title}
              description={productEcosystemOverview.description}
            />
          </div>

          <div className="ecosystem-context">
            {ecosystemContextPillars.map((item) => (
              <div
                key={item.label}
                className="ecosystem-context__item"
                data-eco-reveal="pillar"
              >
                <p className="ecosystem-context__label">{item.label}</p>
                <p className="ecosystem-context__detail">{item.detail}</p>
              </div>
            ))}
          </div>

          <div
            className="ecosystem-flow"
            aria-label="Connected ecosystem workflow"
            data-eco-reveal="flow"
          >
            <ol className="ecosystem-flow__steps">
              {ecosystemFlowSteps.map((step, idx) => (
                <li key={step} className="ecosystem-flow__step">
                  <span className="ecosystem-flow__step-num">0{idx + 1}</span>
                  <span className="ecosystem-flow__step-text">{step}</span>
                  {idx < ecosystemFlowSteps.length - 1 ? (
                    <ArrowRight
                      size={14}
                      strokeWidth={1.75}
                      className="ecosystem-flow__arrow"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
            <span className="ecosystem-flow__status">
              <span className="ecosystem-flow__status-dot" aria-hidden="true" />
              Planned desktop ecosystem
            </span>
          </div>
        </div>

        <div className="ecosystem-grid" data-eco-grid>
          {ecosystemAreas.map((area) => {
            const surfaceClass =
              area.tone === 'obsidian'
                ? 'surface-obsidian'
                : area.tone === 'dark'
                  ? 'surface-dark'
                  : 'surface-light';

            return (
              <article
                key={area.id}
                className={`ecosystem-card ecosystem-card--${area.layout} ecosystem-card--${area.tone} ${surfaceClass}`}
                data-eco-card
                data-eco-reveal="card"
              >
                <div className="ecosystem-card__top">
                  <div className="ecosystem-card__meta">
                    <span className="ecosystem-card__index">{area.index}</span>
                    <span className="ecosystem-card__eyebrow">
                      {area.title}
                    </span>
                  </div>
                  <a
                    href={`#${area.id}`}
                    className="ecosystem-card__link"
                    onClick={(e) => handleAnchorJump(e, area.id)}
                  >
                    <span>Explore {area.title}</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.75}
                      className="ecosystem-card__link-icon"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="ecosystem-card__body">
                  <TextMotion
                    as="h3"
                    variant="heading"
                    delay={0.08}
                    className="ecosystem-card__title"
                  >
                    {area.headline}
                  </TextMotion>
                  <TextMotion
                    as="p"
                    variant="paragraph"
                    delay={0.14}
                    className="ecosystem-card__summary"
                  >
                    {area.summary}
                  </TextMotion>
                </div>

                <ul className="ecosystem-card__capabilities">
                  {area.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="ecosystem-card__capability"
                    >
                      <span
                        className="ecosystem-card__dot"
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>

                <div className="ecosystem-card__visual">
                  {renderEcosystemPreview(area.id)}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
