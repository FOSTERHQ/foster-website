import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Building2, Shield } from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { enterpriseSolutionsData } from '../../solutionsPageData';
import type { EnterpriseDivisionId } from '../../solutionsPageData';
import './EnterpriseSolutions.css';

export function EnterpriseSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeDivisionId, setActiveDivisionId] =
    useState<EnterpriseDivisionId>('global');
  const prevDivRef = useRef(activeDivisionId);

  const activeDivision =
    enterpriseSolutionsData.divisions.find((d) => d.id === activeDivisionId) ??
    enterpriseSolutionsData.divisions[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevDivRef.current === activeDivisionId) {
      return;
    }
    prevDivRef.current = activeDivisionId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeDivisionId]);

  return (
    <section
      ref={sectionRef}
      id="enterprises"
      className="solutions-enterprise"
      aria-labelledby="solutions-enterprise-heading"
    >
      <Container className="solutions-section__inner">
        <div className="solutions-enterprise__header-row">
          <div className="solutions-section__header">
            <SectionHeading
              id="solutions-enterprise-heading"
              eyebrow={enterpriseSolutionsData.eyebrow}
              title={enterpriseSolutionsData.title}
              description={enterpriseSolutionsData.description}
            />
          </div>

          <span
            className="solutions-badge solutions-badge--light"
            data-solutions-reveal
          >
            <span className="solutions-badge__dot" />
            Planned Organizational Structure
          </span>
        </div>

        <div className="solutions-enterprise__grid">
          <div className="enterprise-blueprint" data-solutions-reveal>
            <div className="enterprise-blueprint__head">
              <div className="enterprise-blueprint__title-row">
                <Building2 size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Organizational Division Model</span>
              </div>

              <div
                className="enterprise-blueprint__tabs"
                role="tablist"
                aria-label="Inspect planned enterprise division models"
              >
                {enterpriseSolutionsData.divisions.map((div, index) => {
                  const isSelected = div.id === activeDivisionId;
                  return (
                    <button
                      key={div.id}
                      id={`sol-ent-tab-${div.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="sol-ent-panel"
                      tabIndex={isSelected ? 0 : -1}
                      className={`enterprise-blueprint__tab ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setActiveDivisionId(div.id)}
                      onKeyDown={(e) =>
                        handleTabListKeyDown(
                          e,
                          enterpriseSolutionsData.divisions,
                          index,
                          'sol-ent-tab-',
                          setActiveDivisionId,
                        )
                      }
                    >
                      {div.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              ref={panelRef}
              id="sol-ent-panel"
              role="tabpanel"
              aria-labelledby={`sol-ent-tab-${activeDivisionId}`}
              className="enterprise-blueprint__panel"
            >
              <div className="enterprise-blueprint__panel-top">
                <h3 className="enterprise-blueprint__name">
                  {activeDivision.name}
                </h3>
                <p className="enterprise-blueprint__scope">
                  {activeDivision.workspaceScope}
                </p>
              </div>

              <div className="enterprise-blueprint__depts">
                <p className="enterprise-blueprint__label">
                  Structured Teams & Units
                </p>
                <div className="enterprise-blueprint__chips">
                  {activeDivision.departments.map((dept) => (
                    <span key={dept} className="enterprise-blueprint__chip">
                      {dept}
                    </span>
                  ))}
                </div>
              </div>

              <dl className="enterprise-blueprint__specs">
                <div className="enterprise-blueprint__spec-row">
                  <dt>Invitation Governance</dt>
                  <dd>{activeDivision.invitePolicy}</dd>
                </div>
                <div className="enterprise-blueprint__spec-row">
                  <dt>Role Boundaries</dt>
                  <dd>{activeDivision.roleSummary}</dd>
                </div>
                <div className="enterprise-blueprint__spec-row">
                  <dt>Channel Layout</dt>
                  <dd>{activeDivision.channelStructure}</dd>
                </div>
              </dl>
            </div>

            <p className="enterprise-blueprint__honesty">
              <Shield size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{enterpriseSolutionsData.honestyNote}</span>
            </p>
          </div>

          <div className="enterprise-capabilities" data-solutions-reveal>
            {enterpriseSolutionsData.capabilities.map((cap, idx) => (
              <article key={cap.title} className="enterprise-cap">
                <span className="enterprise-cap__index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="enterprise-cap__title">{cap.title}</h3>
                <p className="enterprise-cap__detail">{cap.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
