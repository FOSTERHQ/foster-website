import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Building,
  Eye,
  KeyRound,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { securityFeaturesData } from '../../featuresPageData';
import type { SecurityRoleId } from '../../featuresPageData';
import './SecurityFeatures.css';

const PILLAR_ICONS = [Building, KeyRound, Layers, Eye] as const;

type AccessTier = 'elevated' | 'standard' | 'restricted';

interface RoleState {
  id: SecurityRoleId;
  direction: 1 | -1;
}

function getAccessTier(accessLabel: string): AccessTier {
  const normalized = accessLabel.trim().toLowerCase();

  if (
    /^(no\b|none\b|restricted|disabled|denied|blocked|n\/a|—|-)/.test(
      normalized,
    ) ||
    normalized.includes('no access') ||
    normalized.includes('restricted')
  ) {
    return 'restricted';
  }

  if (
    normalized.includes('full') ||
    normalized.includes('manage') ||
    normalized.includes('all ') ||
    normalized.includes('control') ||
    normalized.includes('configure') ||
    normalized.includes('approve') ||
    normalized.includes('owner')
  ) {
    return 'elevated';
  }

  return 'standard';
}

export function SecurityFeatures() {
  const sectionRef = useRef<HTMLElement>(null);
  const matrixCardRef = useRef<HTMLDivElement>(null);
  const roleListRef = useRef<HTMLDivElement>(null);
  const roleIndicatorRef = useRef<HTMLSpanElement>(null);
  const roleButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const indicatorMountedRef = useRef(false);

  const [roleState, setRoleState] = useState<RoleState>({
    id: securityFeaturesData.roles[0]?.id ?? 'owner',
    direction: 1,
  });

  const activeRole = roleState.id;

  const selectRole = useCallback((nextId: SecurityRoleId) => {
    setRoleState((prev) => {
      if (prev.id === nextId) return prev;
      const prevIdx = securityFeaturesData.roles.findIndex(
        (r) => r.id === prev.id,
      );
      const nextIdx = securityFeaturesData.roles.findIndex(
        (r) => r.id === nextId,
      );
      return {
        id: nextId,
        direction: nextIdx < prevIdx ? -1 : 1,
      };
    });
  }, []);

  /* Coordinated ScrollTrigger reveal for heading, pillars & governance matrix */
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-security-reveal="heading"]', {
        opacity: 0,
        y: 16,
        duration: 0.48,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-security-reveal="pillar"]', {
        opacity: 0,
        y: 14,
        duration: 0.44,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-security-pillars]',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('[data-security-reveal="inspector"]', {
        opacity: 0,
        y: 20,
        duration: 0.54,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-security-reveal="inspector"]',
          start: 'top 84%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  /* Gliding 2D active pill indicator across role tabs (handles 4-col & 2x2) */
  useLayoutEffect(() => {
    const listEl = roleListRef.current;
    const indicatorEl = roleIndicatorRef.current;
    if (!listEl || !indicatorEl || prefersReducedMotion()) {
      return;
    }

    const syncIndicator = (immediate: boolean) => {
      const activeBtn = roleButtonRefs.current[activeRole];
      if (!activeBtn) return;

      const left = activeBtn.offsetLeft;
      const top = activeBtn.offsetTop;
      const width = activeBtn.offsetWidth;
      const height = activeBtn.offsetHeight;

      if (immediate) {
        indicatorEl.style.transition = 'none';
        indicatorEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        indicatorEl.style.width = `${width}px`;
        indicatorEl.style.height = `${height}px`;
        void indicatorEl.offsetWidth;
        indicatorEl.style.removeProperty('transition');
      } else {
        indicatorEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        indicatorEl.style.width = `${width}px`;
        indicatorEl.style.height = `${height}px`;
      }

      listEl.setAttribute('data-indicator-ready', 'true');
      indicatorMountedRef.current = true;
    };

    syncIndicator(!indicatorMountedRef.current);

    const resizeObserver = new ResizeObserver(() => {
      syncIndicator(true);
    });
    resizeObserver.observe(listEl);

    return () => {
      resizeObserver.disconnect();
    };
  }, [activeRole]);

  /* Cursor-reactive monochrome spotlight on the obsidian governance matrix */
  useEffect(() => {
    const matrixEl = matrixCardRef.current;
    if (
      !matrixEl ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let frameId: number | null = null;
    let clientX = 0;
    let clientY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      clientX = event.clientX;
      clientY = event.clientY;

      if (frameId === null) {
        frameId = window.requestAnimationFrame(() => {
          const rect = matrixEl.getBoundingClientRect();
          matrixEl.style.setProperty(
            '--matrix-cursor-x',
            `${clientX - rect.left}px`,
          );
          matrixEl.style.setProperty(
            '--matrix-cursor-y',
            `${clientY - rect.top}px`,
          );
          matrixEl.style.setProperty('--matrix-cursor-active', '1');
          frameId = null;
        });
      }
    };

    const handleDeactivate = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      matrixEl.style.setProperty('--matrix-cursor-active', '0');
    };

    matrixEl.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    matrixEl.addEventListener('pointerleave', handleDeactivate);
    window.addEventListener('blur', handleDeactivate);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      matrixEl.removeEventListener('pointermove', handlePointerMove);
      matrixEl.removeEventListener('pointerleave', handleDeactivate);
      window.removeEventListener('blur', handleDeactivate);
      matrixEl.style.removeProperty('--matrix-cursor-active');
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features-security"
      className="features-security surface-subtle"
      aria-labelledby="features-security-heading"
    >
      <Container className="features-section__inner">
        <div className="features-security__grid">
          <div className="features-security__narrative">
            <div data-security-reveal="heading">
              <SectionHeading
                id="features-security-heading"
                eyebrow={securityFeaturesData.eyebrow}
                title={securityFeaturesData.title}
                description={securityFeaturesData.description}
              />
            </div>

            <ul
              className="features-security__pillars"
              data-security-pillars
            >
              {securityFeaturesData.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <li
                    key={pillar.title}
                    className="features-security__pillar"
                    data-security-reveal="pillar"
                  >
                    <span
                      className="features-security__pillar-icon"
                      aria-hidden="true"
                    >
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                    <div className="features-security__pillar-body">
                      <h3 className="features-security__pillar-title">
                        {pillar.title}
                      </h3>
                      <p className="features-security__pillar-detail">
                        {pillar.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            className="features-security__inspector"
            data-security-reveal="inspector"
          >
            <div
              ref={matrixCardRef}
              className="security-matrix surface-obsidian"
            >
              <div className="security-matrix__glow" aria-hidden="true" />

              <div className="security-matrix__head">
                <div className="security-matrix__title-block">
                  <span className="features-section__preview-badge">
                    <ShieldCheck
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Conceptual Governance Matrix</span>
                  </span>
                  <h3 className="security-matrix__title">
                    Preview workspace role boundaries
                  </h3>
                </div>

                <div
                  ref={roleListRef}
                  className="security-matrix__roles"
                  role="tablist"
                  aria-label="Inspect conceptual role permissions"
                >
                  <span
                    ref={roleIndicatorRef}
                    className="security-matrix__role-indicator"
                    aria-hidden="true"
                  />
                  {securityFeaturesData.roles.map((role, index) => {
                    const isSelected = role.id === activeRole;
                    return (
                      <button
                        key={role.id}
                        ref={(node) => {
                          roleButtonRefs.current[role.id] = node;
                        }}
                        id={`features-role-tab-${role.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls="features-role-panel"
                        tabIndex={isSelected ? 0 : -1}
                        className={`security-matrix__role-btn ${
                          isSelected ? 'is-selected' : ''
                        }`}
                        onClick={() => selectRole(role.id)}
                        onKeyDown={(e) =>
                          handleTabListKeyDown(
                            e,
                            securityFeaturesData.roles,
                            index,
                            'features-role-tab-',
                            selectRole,
                          )
                        }
                      >
                        {role.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                id="features-role-panel"
                role="tabpanel"
                aria-labelledby={`features-role-tab-${activeRole}`}
                className="security-matrix__rows"
              >
                {securityFeaturesData.permissions.map((row) => {
                  const accessLabel = row.accessByRole[activeRole];
                  const tier = getAccessTier(accessLabel);

                  return (
                    <div
                      key={row.capability}
                      className={`security-matrix__row security-matrix__row--${tier}`}
                    >
                      <div className="security-matrix__row-info">
                        <p className="security-matrix__capability">
                          {row.capability}
                        </p>
                        <p className="security-matrix__scope">
                          {row.scopeNote}
                        </p>
                      </div>

                      <span
                        key={`${activeRole}-${row.capability}`}
                        className={`security-matrix__access security-matrix__access--${tier} ${
                          roleState.direction < 0 ? 'is-left' : 'is-right'
                        }`}
                      >
                        <span
                          className="security-matrix__access-dot"
                          aria-hidden="true"
                        />
                        <span>{accessLabel}</span>
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="security-matrix__honesty">
                {securityFeaturesData.honestyNote}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
