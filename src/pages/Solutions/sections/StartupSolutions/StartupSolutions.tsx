import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  FileText,
  FolderOpen,
  Hash,
  Rocket,
  UserPlus,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { startupSolutionsData } from '../../solutionsPageData';
import type { StartupTabId } from '../../solutionsPageData';
import './StartupSolutions.css';

const STARTUP_TABS: ReadonlyArray<{
  id: StartupTabId;
  label: string;
  icon: typeof Hash;
}> = [
  { id: 'channels', label: 'Workspace Channels', icon: Hash },
  { id: 'invitations', label: 'Team Invitations', icon: UserPlus },
  { id: 'files', label: 'Shared Files', icon: FileText },
];

export function StartupSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<StartupTabId>('channels');
  const prevTabRef = useRef(activeTab);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevTabRef.current === activeTab) {
      return;
    }
    prevTabRef.current = activeTab;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      id="startups"
      className="solutions-startup surface-obsidian"
      aria-labelledby="solutions-startup-heading"
    >
      <Container className="solutions-section__inner">
        <div className="solutions-startup__grid">
          <div className="solutions-startup__narrative">
            <SectionHeading
              id="solutions-startup-heading"
              eyebrow={startupSolutionsData.eyebrow}
              title={startupSolutionsData.title}
              description={startupSolutionsData.description}
              inverse
            />

            <div className="solutions-startup__pillars" data-solutions-reveal>
              {startupSolutionsData.pillars.map((pillar) => (
                <div key={pillar.title} className="startup-pillar">
                  <h3 className="startup-pillar__title">{pillar.title}</h3>
                  <p className="startup-pillar__detail">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="solutions-startup__launchpad" data-solutions-reveal>
            <div className="startup-pad__head">
              <div className="startup-pad__brand">
                <Rocket size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Founding Team Space · Conceptual Preview</span>
              </div>
              <span className="solutions-badge">
                <span className="solutions-badge__dot" />
                Simple Setup
              </span>
            </div>

            <div
              className="startup-pad__tabs"
              role="tablist"
              aria-label="Startup collaboration preview tabs"
            >
              {STARTUP_TABS.map((tab, index) => {
                const Icon = tab.icon;
                const isSelected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    id={`sol-startup-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="sol-startup-panel"
                    tabIndex={isSelected ? 0 : -1}
                    className={`startup-pad__tab ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) =>
                      handleTabListKeyDown(
                        e,
                        STARTUP_TABS,
                        index,
                        'sol-startup-tab-',
                        setActiveTab,
                      )
                    }
                  >
                    <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              ref={panelRef}
              id="sol-startup-panel"
              role="tabpanel"
              aria-labelledby={`sol-startup-tab-${activeTab}`}
              className="startup-pad__panel"
            >
              {activeTab === 'channels' ? (
                <ul className="startup-pad__rows">
                  {startupSolutionsData.channelsPreview.map((ch) => (
                    <li key={ch.channel} className="startup-pad__row">
                      <div>
                        <p className="startup-pad__row-title">{ch.channel}</p>
                        <p className="startup-pad__row-meta">{ch.scope}</p>
                      </div>
                      <span className="startup-pad__tag">Workspace Thread</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {activeTab === 'invitations' ? (
                <ul className="startup-pad__rows">
                  {startupSolutionsData.invitationsPreview.map((member) => (
                    <li key={member.name} className="startup-pad__row">
                      <div>
                        <p className="startup-pad__row-title">{member.name}</p>
                        <p className="startup-pad__row-meta">{member.role}</p>
                      </div>
                      <span className="startup-pad__tag">{member.status}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {activeTab === 'files' ? (
                <ul className="startup-pad__rows">
                  {startupSolutionsData.filesPreview.map((item) => (
                    <li key={item.file} className="startup-pad__row">
                      <div className="startup-pad__file-title">
                        <FolderOpen
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item.file}</span>
                      </div>
                      <span className="startup-pad__tag">{item.channel}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
