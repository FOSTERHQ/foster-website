import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { connectedEcosystemNodes } from '../../productsPageData';
import type { ConnectedNodeId } from '../../productsPageData';
import './ProductsConnected.css';

export function ProductsConnected() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeNodeId, setActiveNodeId] =
    useState<ConnectedNodeId>('conversations');
  const prevNodeRef = useRef<ConnectedNodeId>(activeNodeId);

  const activeNode =
    connectedEcosystemNodes.find((n) => n.id === activeNodeId) ??
    connectedEcosystemNodes[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-products-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevNodeRef.current === activeNodeId) {
      return;
    }
    prevNodeRef.current = activeNodeId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeNodeId]);

  return (
    <section
      ref={sectionRef}
      className="products-connected"
      aria-labelledby="products-connected-heading"
    >
      <Container className="products-section__inner">
        <div className="products-section__header">
          <SectionHeading
            id="products-connected-heading"
            eyebrow="Connected Experience"
            title="One workspace. Connected ways of working."
            description="Inspect how work flows seamlessly across conversations, shared spaces, live sessions, tasks, and organized documents."
          />
        </div>

        <div
          className="products-flow__tablist"
          role="tablist"
          aria-label="Connected ecosystem workflow stages"
          data-products-reveal
        >
          {connectedEcosystemNodes.map((node, index) => {
            const isSelected = node.id === activeNodeId;
            return (
              <button
                key={node.id}
                id={`connected-node-${node.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="products-connected-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`products-flow-tab ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setActiveNodeId(node.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    connectedEcosystemNodes,
                    index,
                    'connected-node-',
                    setActiveNodeId,
                  )
                }
              >
                <div className="products-flow-tab__top">
                  <span className="products-flow-tab__step">{node.step}</span>
                  {index < connectedEcosystemNodes.length - 1 ? (
                    <ArrowRight
                      size={14}
                      strokeWidth={1.75}
                      className="products-flow-tab__arrow"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <span className="products-flow-tab__label">{node.label}</span>
                <span className="products-flow-tab__desc">{node.shortDesc}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={panelRef}
          id="products-connected-panel"
          role="tabpanel"
          aria-labelledby={`connected-node-${activeNode.id}`}
          className="products-connected__panel surface-obsidian"
          data-products-reveal
        >
          <div className="products-connected__panel-head">
            <div>
              <p className="products-connected__eyebrow">
                Stage {activeNode.step} · Connected Context
              </p>
              <h3 className="products-connected__title">{activeNode.label}</h3>
            </div>
            <Link to={activeNode.homeHash} className="products-connected__jump">
              <span>See live interactive preview</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="products-connected__columns">
            <div className="products-connected__col">
              <p className="products-connected__col-label">Receives From</p>
              <p className="products-connected__col-text">
                {activeNode.receivesFrom}
              </p>
            </div>
            <div className="products-connected__col products-connected__col--center">
              <p className="products-connected__col-label">In This Stage</p>
              <p className="products-connected__col-text">
                {activeNode.happensHere}
              </p>
            </div>
            <div className="products-connected__col">
              <p className="products-connected__col-label">Feeds Into</p>
              <p className="products-connected__col-text">
                {activeNode.connectsTo}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
