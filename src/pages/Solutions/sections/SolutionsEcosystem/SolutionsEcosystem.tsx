import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Building2,
  CheckSquare,
  FolderKanban,
  MessageSquare,
  Video,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { solutionsEcosystemData } from '../../solutionsPageData';
import type {
  AudienceScaleId,
  EcosystemAreaId,
} from '../../solutionsPageData';
import './SolutionsEcosystem.css';

const AREA_ICONS: Record<EcosystemAreaId, typeof MessageSquare> = {
  communication: MessageSquare,
  collaboration: FolderKanban,
  meetings: Video,
  productivity: CheckSquare,
  organization: Building2,
};

export function SolutionsEcosystem() {
  const sectionRef = useRef<HTMLElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);

  const [selectedScale, setSelectedScale] =
    useState<AudienceScaleId>('small-teams');
  const prevScaleRef = useRef(selectedScale);

  const activeMatrix =
    solutionsEcosystemData.matrices.find((m) => m.id === selectedScale) ??
    solutionsEcosystemData.matrices[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevScaleRef.current === selectedScale) {
      return;
    }
    prevScaleRef.current = selectedScale;
    const panel = matrixRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [selectedScale]);

  return (
    <section
      ref={sectionRef}
      id="solutions-ecosystem"
      className="solutions-eco surface-obsidian"
      aria-labelledby="solutions-eco-heading"
    >
      <Container className="solutions-section__inner">
        <div className="solutions-section__header">
          <SectionHeading
            id="solutions-eco-heading"
            eyebrow={solutionsEcosystemData.eyebrow}
            title={solutionsEcosystemData.title}
            description={solutionsEcosystemData.description}
            inverse
          />
        </div>

        <div
          className="solutions-eco__tabs"
          role="tablist"
          aria-label="Inspect FOSTER ecosystem by team profile"
          data-solutions-reveal
        >
          {solutionsEcosystemData.matrices.map((item, index) => {
            const isSelected = item.id === selectedScale;
            return (
              <button
                key={item.id}
                id={`sol-eco-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="sol-eco-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`solutions-eco__tab ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => setSelectedScale(item.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    solutionsEcosystemData.matrices,
                    index,
                    'sol-eco-tab-',
                    setSelectedScale,
                  )
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          ref={matrixRef}
          id="sol-eco-panel"
          role="tabpanel"
          aria-labelledby={`sol-eco-tab-${selectedScale}`}
          className="solutions-eco__matrix"
          data-solutions-reveal
        >
          <div className="eco-matrix__summary-bar">
            <h3 className="eco-matrix__audience-title">
              {activeMatrix.label}
            </h3>
            <p className="eco-matrix__audience-desc">{activeMatrix.summary}</p>
          </div>

          <div className="eco-matrix__areas">
            {solutionsEcosystemData.areas.map((area, idx) => {
              const Icon = AREA_ICONS[area.id];
              return (
                <article key={area.id} className="eco-matrix__card">
                  <div className="eco-matrix__card-top">
                    <span className="eco-matrix__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h4 className="eco-matrix__area-name">{area.label}</h4>
                  <p className="eco-matrix__area-focus">
                    {activeMatrix.areaFocus[area.id]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
