import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  CheckSquare,
  FileText,
  Workflow,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import {
  getProductPillar,
  productivityModes,
} from '../../data/productData';
import type { ProductivityModeId } from '../../data/productData';
import { handleTabListKeyDown } from '../../hooks/useTabNavigation';
import './Productivity.css';

const MODE_ICONS: Record<ProductivityModeId, typeof CheckSquare> = {
  tasks: CheckSquare,
  files: FileText,
  notifications: Bell,
  workflows: Workflow,
};

export function Productivity() {
  const pillar = getProductPillar('productivity');
  const [activeModeId, setActiveModeId] =
    useState<ProductivityModeId>('tasks');

  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prevModeRef = useRef<ProductivityModeId>(activeModeId);

  const activeMode =
    productivityModes.find((mode) => mode.id === activeModeId) ??
    productivityModes[0];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-prod-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevModeRef.current === activeModeId) {
      return;
    }
    prevModeRef.current = activeModeId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeModeId]);

  const ActiveIcon = MODE_ICONS[activeMode.id];

  return (
    <section
      ref={sectionRef}
      id="productivity"
      className="productivity-section surface-subtle"
      aria-labelledby="productivity-heading"
    >
      <Container className="productivity-section__inner">
        <div className="productivity-grid">
          <div className="productivity-narrative" data-prod-reveal>
            <SectionHeading
              id="productivity-heading"
              eyebrow={`04 · ${pillar.eyebrow}`}
              title={pillar.title}
              description={pillar.summary}
            />

            <div
              className="productivity-tabs"
              role="tablist"
              aria-label="Productivity capabilities"
            >
              {productivityModes.map((mode, index) => {
                const Icon = MODE_ICONS[mode.id];
                const isSelected = mode.id === activeModeId;

                return (
                  <button
                    key={mode.id}
                    id={`prod-tab-${mode.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="productivity-preview-panel"
                    tabIndex={isSelected ? 0 : -1}
                    className={`productivity-tab ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => setActiveModeId(mode.id)}
                    onKeyDown={(e) =>
                      handleTabListKeyDown(
                        e,
                        productivityModes,
                        index,
                        'prod-tab-',
                        setActiveModeId,
                      )
                    }
                  >
                    <span className="productivity-tab__head">
                      <span
                        className="productivity-tab__icon"
                        aria-hidden="true"
                      >
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <span className="productivity-tab__label">
                        {mode.label}
                      </span>
                    </span>
                    <span className="productivity-tab__summary">
                      {mode.summary}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="productivity-narrative__footer">
              <Button
                to={siteConfig.routes.products}
                variant="outline"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore Productivity in Products
              </Button>
            </div>
          </div>

          <div className="productivity-showcase">
            <div className="prod-window" data-prod-reveal>
              <div className="prod-window__chrome">
                <div className="prod-window__title-wrap">
                  <span className="prod-window__icon" aria-hidden="true">
                    <ActiveIcon size={15} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="prod-window__title">
                      {activeMode.panelTitle}
                    </p>
                    <p className="prod-window__meta">
                      {activeMode.panelSubtitle}
                    </p>
                  </div>
                </div>
                <span className="prod-window__badge">{activeMode.badge}</span>
              </div>

              <div
                ref={panelRef}
                id="productivity-preview-panel"
                role="tabpanel"
                aria-labelledby={`prod-tab-${activeMode.id}`}
                className="prod-window__body"
              >
                <ul className="prod-items">
                  {activeMode.items.map((item) => (
                    <li key={item.title} className="prod-item">
                      <span
                        className={`prod-item__indicator ${
                          item.completed ? 'is-completed' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {item.completed ? (
                          <Check size={12} strokeWidth={2.25} />
                        ) : null}
                      </span>
                      <div className="prod-item__content">
                        <span className="prod-item__title">{item.title}</span>
                        <span className="prod-item__meta">{item.meta}</span>
                      </div>
                      <span
                        className={`prod-item__status ${
                          item.completed ? 'is-completed' : ''
                        }`}
                      >
                        {item.status}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul
                  className="prod-highlights"
                  aria-label="Key productivity highlights"
                >
                  {pillar.highlights.map((highlight) => (
                    <li key={highlight} className="prod-highlights__item">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="prod-window__footer">
                <span>{activeMode.footerNote}</span>
                <span>Synced across FOSTER</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
