import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  FolderKanban,
  GitBranch,
  Users,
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
  collaborationModes,
  getProductPillar,
} from '../../data/productData';
import type { CollaborationModeId } from '../../data/productData';
import { handleTabListKeyDown } from '../../hooks/useTabNavigation';
import './Collaboration.css';

const MODE_ICONS: Record<CollaborationModeId, typeof FolderKanban> = {
  workspaces: FolderKanban,
  departments: Building2,
  groups: Users,
  coordination: GitBranch,
};

export function Collaboration() {
  const pillar = getProductPillar('collaboration');
  const [activeModeId, setActiveModeId] =
    useState<CollaborationModeId>('workspaces');

  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prevModeRef = useRef<CollaborationModeId>(activeModeId);

  const activeMode =
    collaborationModes.find((mode) => mode.id === activeModeId) ??
    collaborationModes[0];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-collab-reveal]', root);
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
      id="collaboration"
      className="collaboration-section surface-subtle"
      aria-labelledby="collaboration-heading"
    >
      <Container className="collaboration-section__inner">
        <div className="collaboration-grid">
          <div className="collaboration-narrative" data-collab-reveal>
            <SectionHeading
              id="collaboration-heading"
              eyebrow={`02 · ${pillar.eyebrow}`}
              title={pillar.title}
              description={pillar.summary}
            />

            <div
              className="collaboration-tabs"
              role="tablist"
              aria-label="Collaboration capabilities"
            >
              {collaborationModes.map((mode, index) => {
                const Icon = MODE_ICONS[mode.id];
                const isSelected = mode.id === activeModeId;

                return (
                  <button
                    key={mode.id}
                    id={`collab-tab-${mode.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="collaboration-preview-panel"
                    tabIndex={isSelected ? 0 : -1}
                    className={`collaboration-tab ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => setActiveModeId(mode.id)}
                    onKeyDown={(e) =>
                      handleTabListKeyDown(
                        e,
                        collaborationModes,
                        index,
                        'collab-tab-',
                        setActiveModeId,
                      )
                    }
                  >
                    <span className="collaboration-tab__head">
                      <span
                        className="collaboration-tab__icon"
                        aria-hidden="true"
                      >
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <span className="collaboration-tab__label">
                        {mode.label}
                      </span>
                    </span>
                    <span className="collaboration-tab__summary">
                      {mode.summary}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="collaboration-narrative__footer">
              <Button
                to={siteConfig.routes.products}
                variant="outline"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore Collaboration in Products
              </Button>
            </div>
          </div>

          <div className="collaboration-showcase">
            <div className="collab-window" data-collab-reveal>
              <div className="collab-window__chrome">
                <div className="collab-window__title-wrap">
                  <span className="collab-window__icon" aria-hidden="true">
                    <ActiveIcon size={15} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="collab-window__title">
                      {activeMode.headerTitle}
                    </p>
                    <p className="collab-window__meta">
                      {activeMode.headerMeta}
                    </p>
                  </div>
                </div>
                <span className="collab-window__badge">
                  {activeMode.contextBadge}
                </span>
              </div>

              <div
                ref={panelRef}
                id="collaboration-preview-panel"
                role="tabpanel"
                aria-labelledby={`collab-tab-${activeMode.id}`}
                className="collab-window__body"
              >
                <ul className="collab-spaces">
                  {activeMode.spaces.map((space) => (
                    <li
                      key={space.name}
                      className={`collab-space ${
                        space.active ? 'is-active' : ''
                      }`}
                    >
                      <div className="collab-space__info">
                        <span className="collab-space__name">{space.name}</span>
                        <span className="collab-space__scope">
                          {space.scope}
                        </span>
                      </div>
                      <div className="collab-space__right">
                        <span className="collab-space__members">
                          {space.members}
                        </span>
                        <span className="collab-space__status">
                          {space.status}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="collab-brief">
                  <p className="collab-brief__title">
                    {activeMode.sharedBrief.title}
                  </p>
                  <p className="collab-brief__detail">
                    {activeMode.sharedBrief.detail}
                  </p>
                  <div className="collab-brief__tags">
                    {activeMode.sharedBrief.tags.map((tag) => (
                      <span key={tag} className="collab-brief__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="collab-window__footer">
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
