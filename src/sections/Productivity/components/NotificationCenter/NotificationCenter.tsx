import { useState } from 'react';
import {
  AtSign,
  Bell,
  CheckCheck,
  CheckSquare,
  FileText,
  FolderKanban,
  Video,
} from 'lucide-react';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { initialNotifications } from '../../productivityData';
import type { NotificationCategory } from '../../productivityData';
import './NotificationCenter.css';

const CATEGORY_ICONS: Record<NotificationCategory, typeof Bell> = {
  'Task assignment': CheckSquare,
  'Project update': FolderKanban,
  'Team mention': AtSign,
  'New shared file': FileText,
  'Meeting update': Video,
};

export interface NotificationCenterProps {
  readIds: ReadonlySet<string>;
  onToggleRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export function NotificationCenter({
  readIds,
  onToggleRead,
  onMarkAllRead,
}: NotificationCenterProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'unread'>('all');

  const unreadCount = initialNotifications.filter(
    (item) => !readIds.has(item.id),
  ).length;

  const visibleNotifications =
    filterMode === 'unread'
      ? initialNotifications.filter((item) => !readIds.has(item.id))
      : initialNotifications;

  return (
    <div className="prod-subblock prod-notifications">
      <div className="prod-subblock__header">
        <TextMotion as="p" variant="eyebrow" className="prod-subblock__eyebrow">
          Notifications &amp; Activity Context
        </TextMotion>
        <TextMotion as="h3" variant="heading" className="prod-subblock__title">
          Stay informed without losing focus.
        </TextMotion>
        <TextMotion
          as="p"
          variant="paragraph"
          delay={0.1}
          className="prod-subblock__desc"
        >
          Quiet monochrome notifications prioritize meaningful work signals—new
          task assignments, project shifts, mentions, shared documents, and
          meeting outcomes—without noisy visual clutter.
        </TextMotion>
      </div>

      <div className="prod-notif-center" data-prod-reveal>
        <div className="prod-notif-center__head">
          <div className="prod-notif-center__title-row">
            <Bell size={16} strokeWidth={1.75} aria-hidden="true" />
            <h4 className="prod-notif-center__title">Studio Notifications</h4>
            <span className="prod-status-pill" aria-live="polite">
              {unreadCount} unread
            </span>
          </div>

          <div className="prod-notif-center__actions">
            <div
              className="prod-notif-filter"
              role="group"
              aria-label="Filter notifications"
            >
              <button
                type="button"
                aria-pressed={filterMode === 'all'}
                className={`prod-filter-pill ${
                  filterMode === 'all' ? 'is-selected' : ''
                }`}
                onClick={() => setFilterMode('all')}
              >
                All ({initialNotifications.length})
              </button>
              <button
                type="button"
                aria-pressed={filterMode === 'unread'}
                className={`prod-filter-pill ${
                  filterMode === 'unread' ? 'is-selected' : ''
                }`}
                onClick={() => setFilterMode('unread')}
              >
                Unread ({unreadCount})
              </button>
            </div>

            <button
              type="button"
              className="prod-mark-all-btn"
              disabled={unreadCount === 0}
              onClick={onMarkAllRead}
            >
              <CheckCheck size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Mark all as read</span>
            </button>
          </div>
        </div>

        {visibleNotifications.length > 0 ? (
          <ul className="prod-notif-list">
            {visibleNotifications.map((item) => {
              const Icon = CATEGORY_ICONS[item.category];
              const isRead = readIds.has(item.id);
              return (
                <li
                  key={item.id}
                  className={`prod-notif-row ${isRead ? 'is-read' : ''}`}
                >
                  <div className="prod-notif-row__left">
                    <span
                      className={`prod-notif-row__dot ${
                        isRead ? 'is-read' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span className="prod-notif-row__icon" aria-hidden="true">
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <div className="prod-notif-row__copy">
                      <div className="prod-notif-row__top">
                        <span className="prod-notif-row__category">
                          {item.category}
                        </span>
                        <span className="prod-notif-row__time">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="prod-notif-row__message">{item.message}</p>
                      <p className="prod-notif-row__context">{item.context}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="prod-notif-row__toggle"
                    aria-label={
                      isRead
                        ? `Mark "${item.message}" as unread`
                        : `Mark "${item.message}" as read`
                    }
                    onClick={() => onToggleRead(item.id)}
                  >
                    {isRead ? 'Mark unread' : 'Mark as read'}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="prod-notif-empty">
            <p>All workspace notifications have been reviewed.</p>
          </div>
        )}
      </div>
    </div>
  );
}
