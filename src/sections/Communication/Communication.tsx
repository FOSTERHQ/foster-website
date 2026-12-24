import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ArrowRight,
  Hash,
  Inbox,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import {
  communicationModes,
  getProductPillar,
} from '../../data/productData';
import type { CommunicationModeId } from '../../data/productData';
import './Communication.css';

const MODE_ICONS: Record<CommunicationModeId, typeof Hash> = {
  channels: Hash,
  direct: MessageSquare,
  groups: Users,
  requests: Inbox,
};

export function Communication() {
  const pillar = getProductPillar('communication');
  const [activeModeId, setActiveModeId] =
    useState<CommunicationModeId>('channels');

  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const activeMode =
    communicationModes.find((mode) => mode.id === activeModeId) ??
    communicationModes[0];

  /* Restrained scroll-triggered section entrance */
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-comm-reveal]', {
        opacity: 0,
        y: 20,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* Subtle transition when switching between communication modes */
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const panel = panelRef.current;
    if (!panel || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(panel, {
        opacity: 0.35,
        y: 6,
        duration: 0.22,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    }, panelRef);

    return () => ctx.revert();
  }, [activeModeId]);

  const handleTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = communicationModes.length;
    let nextIndex = -1;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex >= 0) {
      event.preventDefault();
      const nextMode = communicationModes[nextIndex];
      setActiveModeId(nextMode.id);
      const nextTab = document.getElementById(`comm-tab-${nextMode.id}`);
      nextTab?.focus();
    }
  };

  const ActiveIcon = MODE_ICONS[activeMode.id];

  return (
    <section
      ref={sectionRef}
      id="communication"
      className="communication-section"
      aria-labelledby="communication-heading"
    >
      <Container className="communication-section__inner">
        <div className="communication-grid">
          <div className="communication-narrative" data-comm-reveal>
            <SectionHeading
              id="communication-heading"
              eyebrow={`01 · ${pillar.eyebrow}`}
              title={pillar.title}
              description={pillar.summary}
            />

            <div
              className="communication-tabs"
              role="tablist"
              aria-label="Communication capabilities"
            >
              {communicationModes.map((mode, index) => {
                const Icon = MODE_ICONS[mode.id];
                const isSelected = mode.id === activeModeId;

                return (
                  <button
                    key={mode.id}
                    id={`comm-tab-${mode.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="communication-preview-panel"
                    tabIndex={isSelected ? 0 : -1}
                    className={`communication-tab ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => setActiveModeId(mode.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    <span className="communication-tab__head">
                      <span
                        className="communication-tab__icon"
                        aria-hidden="true"
                      >
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <span className="communication-tab__label">
                        {mode.label}
                      </span>
                    </span>
                    <span className="communication-tab__summary">
                      {mode.summary}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="communication-narrative__footer">
              <Button
                to={siteConfig.routes.products}
                variant="outline"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore Communication in Products
              </Button>
            </div>
          </div>

          <div className="communication-showcase" data-comm-reveal>
            <div className="comm-window">
              <div className="comm-window__chrome">
                <div className="comm-window__channel">
                  <span className="comm-window__icon" aria-hidden="true">
                    <ActiveIcon size={15} strokeWidth={1.75} />
                  </span>
                  <div className="comm-window__title-group">
                    <span className="comm-window__title">
                      {activeMode.headerTitle}
                    </span>
                    <span className="comm-window__meta">
                      {activeMode.headerMeta}
                    </span>
                  </div>
                </div>

                <div className="comm-window__tools">
                  <span className="comm-window__search" aria-hidden="true">
                    <Search size={13} strokeWidth={1.75} />
                    <span>Search context</span>
                  </span>
                  <span className="comm-window__badge">
                    {activeMode.contextBadge}
                  </span>
                </div>
              </div>

              <div
                ref={panelRef}
                id="communication-preview-panel"
                role="tabpanel"
                aria-labelledby={`comm-tab-${activeMode.id}`}
                className="comm-window__body"
              >
                {activeMode.requestPreview ? (
                  <div className="comm-request">
                    <div className="comm-request__sender">
                      <span className="comm-request__avatar">
                        {activeMode.requestPreview.senderInitials}
                      </span>
                      <div>
                        <p className="comm-request__name">
                          {activeMode.requestPreview.senderName}
                        </p>
                        <p className="comm-request__org">
                          {activeMode.requestPreview.senderOrg}
                        </p>
                      </div>
                    </div>

                    <p className="comm-request__note">
                      {activeMode.requestPreview.note}
                    </p>

                    <div className="comm-request__policy">
                      <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        Review sender identity and context before opening the
                        conversation thread.
                      </span>
                    </div>

                    <div className="comm-request__states" aria-hidden="true">
                      <span className="comm-request__pill comm-request__pill--primary">
                        Accept into inbox
                      </span>
                      <span className="comm-request__pill">Decline</span>
                    </div>
                  </div>
                ) : (
                  <ul className="comm-thread">
                    {activeMode.messages.map((message) => (
                      <li
                        key={`${activeMode.id}-${message.time}`}
                        className="comm-message"
                      >
                        <span
                          className={`comm-message__avatar ${
                            message.mutedAvatar
                              ? 'comm-message__avatar--muted'
                              : ''
                          }`}
                          aria-hidden="true"
                        >
                          {message.initials}
                        </span>
                        <div className="comm-message__content">
                          <div className="comm-message__meta">
                            <span className="comm-message__author">
                              {message.author}
                            </span>
                            <span className="comm-message__role">
                              {message.role}
                            </span>
                            <span className="comm-message__time">
                              {message.time}
                            </span>
                          </div>
                          <p className="comm-message__body">{message.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <ul
                  className="comm-highlights"
                  aria-label="Key communication highlights"
                >
                  {pillar.highlights.map((highlight) => (
                    <li key={highlight} className="comm-highlights__item">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="comm-window__footer">
                <span>{activeMode.footerLeft}</span>
                <span>{activeMode.footerRight}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
