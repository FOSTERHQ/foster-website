import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import { getProductPillar, securityControls } from '../../data/productData';
import type { SecurityControl } from '../../data/productData';
import { handleTabListKeyDown } from '../../hooks/useTabNavigation';
import './Security.css';

const CONTROL_ICONS: Record<SecurityControl['id'], typeof KeyRound> = {
  access: KeyRound,
  policy: ShieldCheck,
  audit: ClipboardCheck,
};

export function Security() {
  const pillar = getProductPillar('security');
  const [activeControlId, setActiveControlId] =
    useState<SecurityControl['id']>('access');

  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prevModeRef = useRef<SecurityControl['id']>(activeControlId);

  const activeControl =
    securityControls.find((item) => item.id === activeControlId) ??
    securityControls[0];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-security-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevModeRef.current === activeControlId) {
      return;
    }
    prevModeRef.current = activeControlId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeControlId]);

  const ActiveIcon = CONTROL_ICONS[activeControl.id];

  return (
    <section
      ref={sectionRef}
      id="security"
      className="security-section surface-dark"
      aria-labelledby="security-heading"
    >
      <Container className="security-section__inner">
        <div className="security-grid">
          <div className="security-narrative" data-security-reveal>
            <SectionHeading
              id="security-heading"
              eyebrow={`05 · ${pillar.eyebrow}`}
              title={pillar.title}
              description={pillar.summary}
              inverse
            />

            <div
              className="security-tabs"
              role="tablist"
              aria-label="Security governance controls"
            >
              {securityControls.map((control, index) => {
                const Icon = CONTROL_ICONS[control.id];
                const isSelected = control.id === activeControlId;

                return (
                  <button
                    key={control.id}
                    id={`sec-tab-${control.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="security-preview-panel"
                    tabIndex={isSelected ? 0 : -1}
                    className={`security-tab ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => setActiveControlId(control.id)}
                    onKeyDown={(e) =>
                      handleTabListKeyDown(
                        e,
                        securityControls,
                        index,
                        'sec-tab-',
                        setActiveControlId,
                      )
                    }
                  >
                    <span className="security-tab__head">
                      <span
                        className="security-tab__icon"
                        aria-hidden="true"
                      >
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <span className="security-tab__label">
                        {control.label}
                      </span>
                    </span>
                    <span className="security-tab__summary">
                      {control.summary}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="security-narrative__footer">
              <Button
                to={siteConfig.routes.contact}
                variant="outline"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Discuss Enterprise Governance
              </Button>
            </div>
          </div>

          <div className="security-showcase">
            <div className="security-console" data-security-reveal>
              <div className="security-console__chrome">
                <div className="security-console__title-wrap">
                  <span
                    className="security-console__icon"
                    aria-hidden="true"
                  >
                    <ActiveIcon size={16} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="security-console__title">
                      {activeControl.label}
                    </p>
                    <p className="security-console__meta">
                      {activeControl.scope}
                    </p>
                  </div>
                </div>
                <span className="security-console__status">
                  {activeControl.status}
                </span>
              </div>

              <div
                ref={panelRef}
                id="security-preview-panel"
                role="tabpanel"
                aria-labelledby={`sec-tab-${activeControl.id}`}
                className="security-console__body"
              >
                <p className="security-console__summary">
                  {activeControl.summary}
                </p>

                <ul className="security-console__controls">
                  {activeControl.controls.map((item) => (
                    <li key={item} className="security-console__control">
                      <CheckCircle2
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="security-console__pillars">
                  {pillar.highlights.map((highlight) => (
                    <div key={highlight} className="security-console__pillar">
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>

              <div className="security-console__footer">
                <span>FOSTER Organization Administration</span>
                <span>Planned governance architecture</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
