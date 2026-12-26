import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckSquare,
  FolderKanban,
  MessageSquare,
  Monitor,
  Video,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { platformEvolutionData } from '../../roadmapData';
import './PlatformEvolution.css';

const EVOLUTION_ICONS = [
  MessageSquare,
  FolderKanban,
  Video,
  CheckSquare,
  Monitor,
] as const;

export function PlatformEvolution() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [selectedId, setSelectedId] = useState<string>(
    platformEvolutionData.areas[0].id,
  );
  const prevIdRef = useRef(selectedId);

  const activeArea =
    platformEvolutionData.areas.find((a) => a.id === selectedId) ??
    platformEvolutionData.areas[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-roadmap-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevIdRef.current === selectedId) {
      return;
    }
    prevIdRef.current = selectedId;
    const el = panelRef.current;
    if (!el) return;
    return animatePanelFade(el);
  }, [selectedId]);

  const activeIdx = platformEvolutionData.areas.findIndex(
    (a) => a.id === activeArea.id,
  );
  const ActiveIcon = EVOLUTION_ICONS[Math.max(0, activeIdx) % EVOLUTION_ICONS.length];

  return (
    <section
      ref={sectionRef}
      id="platform-evolution"
      className="platform-evolution surface-obsidian"
      aria-labelledby="platform-evolution-heading"
    >
      <Container className="roadmap-section__inner">
        <div className="roadmap-section__header">
          <SectionHeading
            id="platform-evolution-heading"
            eyebrow={platformEvolutionData.eyebrow}
            title={platformEvolutionData.title}
            description={platformEvolutionData.description}
            inverse
          />
        </div>

        <div
          className="evolution__tabs"
          role="tablist"
          aria-label="Inspect FOSTER platform evolution areas"
          data-roadmap-reveal
        >
          {platformEvolutionData.areas.map((item, idx) => {
            const Icon = EVOLUTION_ICONS[idx % EVOLUTION_ICONS.length];
            const isSelected = item.id === activeArea.id;

            return (
              <button
                key={item.id}
                id={`roadmap-evo-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="roadmap-evo-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`evolution-tab ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(item.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    platformEvolutionData.areas,
                    idx,
                    'roadmap-evo-tab-',
                    setSelectedId,
                  )
                }
              >
                <div className="evolution-tab__top">
                  <span className="evolution-tab__index">{item.index}</span>
                  <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span className="evolution-tab__area">{item.area}</span>
                <span className="evolution-tab__focus">{item.focusLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={panelRef}
          id="roadmap-evo-panel"
          role="tabpanel"
          aria-labelledby={`roadmap-evo-tab-${activeArea.id}`}
          className="evolution-stage"
          data-roadmap-reveal
        >
          <div className="evolution-stage__main">
            <span className="evolution-stage__icon" aria-hidden="true">
              <ActiveIcon size={18} strokeWidth={1.75} />
            </span>
            <div>
              <p className="evolution-stage__eyebrow">
                Area {activeArea.index} · {activeArea.focusLabel}
              </p>
              <h3 className="evolution-stage__title">{activeArea.area}</h3>
              <p className="evolution-stage__desc">{activeArea.description}</p>
            </div>
          </div>

          <div className="evolution-stage__link">
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{activeArea.connectsTo}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
