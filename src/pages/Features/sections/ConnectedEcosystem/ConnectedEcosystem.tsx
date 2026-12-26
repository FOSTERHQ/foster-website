import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckSquare,
  FolderKanban,
  MessageSquare,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import { connectedEcosystemData } from '../../featuresPageData';
import type { EcosystemHubNodeId } from '../../featuresPageData';
import './ConnectedEcosystem.css';

const HUB_ICONS: Record<EcosystemHubNodeId, typeof MessageSquare> = {
  communication: MessageSquare,
  collaboration: FolderKanban,
  meetings: Video,
  productivity: CheckSquare,
  governance: ShieldCheck,
};

export function ConnectedEcosystem() {
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const [activeId, setActiveId] = useState<EcosystemHubNodeId>('communication');
  const prevIdRef = useRef(activeId);

  const activeNode =
    connectedEcosystemData.nodes.find((n) => n.id === activeId) ??
    connectedEcosystemData.nodes[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-features-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevIdRef.current === activeId) {
      return;
    }
    prevIdRef.current = activeId;
    const detail = detailRef.current;
    if (!detail) return;
    return animatePanelFade(detail);
  }, [activeId]);

  const ActiveIcon = HUB_ICONS[activeNode.id];

  return (
    <section
      ref={sectionRef}
      id="features-ecosystem"
      className="features-eco surface-obsidian"
      aria-labelledby="features-eco-heading"
    >
      <Container className="features-section__inner">
        <div className="features-section__header">
          <SectionHeading
            id="features-eco-heading"
            eyebrow={connectedEcosystemData.eyebrow}
            title={connectedEcosystemData.title}
            description={connectedEcosystemData.description}
            inverse
          />
        </div>

        <div
          className="features-eco__nodes"
          role="tablist"
          aria-label="Connected ecosystem capabilities"
          data-features-reveal
        >
          {connectedEcosystemData.nodes.map((node, index) => {
            const Icon = HUB_ICONS[node.id];
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                id={`features-eco-tab-${node.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="features-eco-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`eco-node ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setActiveId(node.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    connectedEcosystemData.nodes,
                    index,
                    'features-eco-tab-',
                    setActiveId,
                  )
                }
              >
                <span className="eco-node__top">
                  <span className="eco-node__index">{node.index}</span>
                  <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="eco-node__label">{node.label}</span>
                <span className="eco-node__tagline">{node.tagline}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={detailRef}
          id="features-eco-panel"
          role="tabpanel"
          aria-labelledby={`features-eco-tab-${activeNode.id}`}
          className="features-eco__detail"
          data-features-reveal
        >
          <div className="eco-detail__head">
            <div className="eco-detail__title-wrap">
              <span className="eco-detail__icon" aria-hidden="true">
                <ActiveIcon size={18} strokeWidth={1.75} />
              </span>
              <div>
                <p className="eco-detail__eyebrow">
                  Stage {activeNode.index} · Shared Workspace Continuity
                </p>
                <h3 className="eco-detail__title">{activeNode.label}</h3>
              </div>
            </div>

            <button
              type="button"
              className="eco-detail__jump"
              onClick={() => scrollToTarget(activeNode.sectionTarget)}
            >
              <span>Inspect section above</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="eco-detail__flow">
            <div className="eco-detail__step">
              <p className="eco-detail__step-label">Context Enters From</p>
              <p className="eco-detail__step-text">{activeNode.inputContext}</p>
            </div>

            <span className="eco-detail__connector" aria-hidden="true">
              <ArrowRight size={16} strokeWidth={1.75} />
            </span>

            <div className="eco-detail__step eco-detail__step--focus">
              <p className="eco-detail__step-label">Core Platform Role</p>
              <p className="eco-detail__step-text">{activeNode.coreAction}</p>
            </div>

            <span className="eco-detail__connector" aria-hidden="true">
              <ArrowRight size={16} strokeWidth={1.75} />
            </span>

            <div className="eco-detail__step">
              <p className="eco-detail__step-label">Feeds Directly Into</p>
              <p className="eco-detail__step-text">
                {activeNode.outputContext}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
