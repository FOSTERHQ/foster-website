import { ArrowRight, FileText, Hash } from 'lucide-react';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import {
  collaborationActivityFeed,
  connectedContextChain,
} from '../../collaborationData';
import './CollaborationActivity.css';

export function CollaborationActivity() {
  return (
    <div className="collab-subblock collab-context">
      <div className="collab-subblock__header">
        <TextMotion
          as="p"
          variant="eyebrow"
          className="collab-subblock__eyebrow"
        >
          Shared Collaboration Context
        </TextMotion>
        <TextMotion as="h3" variant="heading" className="collab-subblock__title">
          Keep people and work connected.
        </TextMotion>
        <TextMotion
          as="p"
          variant="paragraph"
          delay={0.1}
          className="collab-subblock__desc"
        >
          Instead of scattering decisions across chat apps, folders, and
          separate trackers, FOSTER preserves the link between people,
          workspaces, teams, projects, and discussions.
        </TextMotion>
      </div>

      <ol
        className="collab-chain"
        aria-label="How FOSTER connects people and work"
        data-collab-reveal
      >
        {connectedContextChain.map((node, index) => (
          <li key={node.category} className="collab-chain__node">
            <div className="collab-chain__top">
              <span className="collab-chain__step">{node.step}</span>
              <span className="collab-chain__category">{node.category}</span>
              {index < connectedContextChain.length - 1 ? (
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  className="collab-chain__arrow"
                  aria-hidden="true"
                />
              ) : null}
            </div>
            <p className="collab-chain__entity">{node.entity}</p>
            <p className="collab-chain__detail">{node.detail}</p>
          </li>
        ))}
      </ol>

      <div className="collab-feed">
        <div className="collab-feed__head">
          <h4 className="collab-feed__title">
            Unified Activity across Northstar Studio
          </h4>
          <span className="collab-feed__meta">
            Every update preserves team, project &amp; thread context
          </span>
        </div>

        <ul className="collab-feed__list">
          {collaborationActivityFeed.map((item) => (
            <li key={item.id} className="collab-feed__item">
              <div className="collab-feed__person">
                <span className="ws-avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <div>
                  <p className="collab-feed__name">{item.person}</p>
                  <p className="collab-feed__role">
                    {item.role} · {item.team}
                  </p>
                </div>
                <span className="collab-feed__time">{item.time}</span>
              </div>

              <p className="collab-feed__summary">{item.summary}</p>

              <div className="collab-feed__tags">
                <span className="collab-feed__tag">{item.project}</span>
                <span className="collab-feed__tag">
                  <Hash size={12} aria-hidden="true" />
                  <span>{item.discussion.replace('#', '')}</span>
                </span>
                <span className="collab-feed__tag">
                  <FileText size={12} aria-hidden="true" />
                  <span>{item.resource}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
