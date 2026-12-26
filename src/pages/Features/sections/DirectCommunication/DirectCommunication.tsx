import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  FileText,
  Hash,
  Inbox,
  Layers,
  MessageSquare,
  Paperclip,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { directCommunicationData } from '../../featuresPageData';
import type { CommPreviewFilter } from '../../featuresPageData';
import './DirectCommunication.css';

const HIGHLIGHT_ICONS = [MessageSquare, Inbox, Layers, Paperclip] as const;

const FILTER_OPTIONS: ReadonlyArray<{ id: CommPreviewFilter; label: string }> =
  [
    { id: 'all', label: 'All views' },
    { id: 'direct', label: 'Direct & Group' },
    { id: 'requests', label: 'Requests' },
  ];

export function DirectCommunication() {
  const sectionRef = useRef<HTMLElement>(null);
  const threadPaneRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<CommPreviewFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(
    directCommunicationData.conversations[0].id,
  );
  const prevSelectedRef = useRef(selectedId);

  const visibleConversations = directCommunicationData.conversations.filter(
    (item) => activeFilter === 'all' || item.filter === activeFilter,
  );

  const activeConversation =
    visibleConversations.find((item) => item.id === selectedId) ??
    visibleConversations[0] ??
    directCommunicationData.conversations[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-features-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevSelectedRef.current === activeConversation.id) {
      return;
    }
    prevSelectedRef.current = activeConversation.id;
    const pane = threadPaneRef.current;
    if (!pane) return;
    return animatePanelFade(pane);
  }, [activeConversation.id]);

  const handleFilterChange = (filter: CommPreviewFilter) => {
    setActiveFilter(filter);
    const matching = directCommunicationData.conversations.filter(
      (item) => filter === 'all' || item.filter === filter,
    );
    if (matching.length > 0 && !matching.some((c) => c.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="features-communication"
      className="features-comm surface-subtle"
      aria-labelledby="features-comm-heading"
    >
      <Container className="features-section__inner">
        <div className="features-comm__grid">
          <div className="features-comm__narrative">
            <SectionHeading
              id="features-comm-heading"
              eyebrow={directCommunicationData.eyebrow}
              title={directCommunicationData.title}
              description={directCommunicationData.description}
            />

            <ul className="features-comm__highlights" data-features-reveal>
              {directCommunicationData.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <li key={item.title} className="features-comm__highlight">
                    <span
                      className="features-comm__highlight-icon"
                      aria-hidden="true"
                    >
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="features-comm__highlight-title">
                        {item.title}
                      </h3>
                      <p className="features-comm__highlight-detail">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            className="features-comm__mockup surface-obsidian"
            data-features-reveal
          >
            <div className="comm-mockup__topbar">
              <span className="features-section__preview-badge">
                <span className="features-section__preview-dot" />
                {directCommunicationData.previewLabel}
              </span>
              <div
                className="comm-mockup__filters"
                role="group"
                aria-label="Filter preview conversations"
              >
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={activeFilter === opt.id}
                    className={`comm-mockup__filter-btn ${
                      activeFilter === opt.id ? 'is-active' : ''
                    }`}
                    onClick={() => handleFilterChange(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="comm-mockup__workspace">
              <div
                className="comm-mockup__sidebar"
                aria-label="Conceptual conversation list"
              >
                <p className="comm-mockup__rail-label">Inbox Structure</p>
                <ul className="comm-mockup__list">
                  {visibleConversations.map((conv) => {
                    const isSelected = conv.id === activeConversation.id;
                    const ConvIcon =
                      conv.filter === 'channel'
                        ? Hash
                        : conv.filter === 'requests'
                          ? Inbox
                          : conv.id === 'group-sync'
                            ? Users
                            : MessageSquare;

                    return (
                      <li key={conv.id}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          className={`comm-mockup__item ${
                            isSelected ? 'is-selected' : ''
                          }`}
                          onClick={() => setSelectedId(conv.id)}
                        >
                          <span className="comm-mockup__item-head">
                            <ConvIcon size={14} strokeWidth={1.75} aria-hidden="true" />
                            <span className="comm-mockup__item-name">
                              {conv.title}
                            </span>
                            {conv.unread ? (
                              <span className="comm-mockup__item-badge">
                                {conv.unread}
                              </span>
                            ) : null}
                          </span>
                          <span className="comm-mockup__item-kind">
                            {conv.kindLabel}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div ref={threadPaneRef} className="comm-mockup__thread">
                <div className="comm-mockup__thread-head">
                  <div>
                    <h4 className="comm-mockup__thread-title">
                      {activeConversation.title}
                    </h4>
                    <p className="comm-mockup__thread-meta">
                      {activeConversation.kindLabel} ·{' '}
                      {activeConversation.contextLine}
                    </p>
                  </div>
                </div>

                {activeConversation.isRequest ? (
                  <div className="comm-mockup__request-banner">
                    <ShieldAlert
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="comm-mockup__request-title">
                        Screened Message Request
                      </p>
                      <p className="comm-mockup__request-desc">
                        Planned review safeguard separating unfamiliar outreach
                        from daily team messaging.
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="comm-mockup__messages">
                  {activeConversation.messages.map((msg) => (
                    <article
                      key={`${msg.sender}-${msg.time}`}
                      className="comm-mockup__message"
                    >
                      <div className="comm-mockup__msg-head">
                        <span className="comm-mockup__msg-sender">
                          {msg.sender}
                        </span>
                        <span className="comm-mockup__msg-role">
                          {msg.role}
                        </span>
                        <span className="comm-mockup__msg-time">
                          {msg.time}
                        </span>
                      </div>
                      <p className="comm-mockup__msg-body">{msg.body}</p>
                      {msg.attachment ? (
                        <div className="comm-mockup__attachment">
                          <FileText
                            size={15}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="comm-mockup__attachment-name">
                              {msg.attachment.name}
                            </p>
                            <p className="comm-mockup__attachment-meta">
                              {msg.attachment.meta}
                            </p>
                          </div>
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>

                <div className="comm-mockup__footer-note">
                  <span>
                    Interactive UI preview using illustrative sample messages
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
