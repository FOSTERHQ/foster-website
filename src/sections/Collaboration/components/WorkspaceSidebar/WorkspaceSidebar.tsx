import {
  Building2,
  FileText,
  FolderKanban,
  LayoutGrid,
  Settings,
  Users,
} from 'lucide-react';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import {
  studioWorkspace,
  workspaceNavItems,
} from '../../collaborationData';
import type { WorkspaceNavId } from '../../collaborationData';
import './WorkspaceSidebar.css';

const NAV_ICONS: Record<WorkspaceNavId, typeof LayoutGrid> = {
  overview: LayoutGrid,
  teams: Building2,
  projects: FolderKanban,
  resources: FileText,
  members: Users,
  settings: Settings,
};

export interface WorkspaceSidebarProps {
  activeNav: WorkspaceNavId;
  onSelectNav: (navId: WorkspaceNavId) => void;
}

export function WorkspaceSidebar({
  activeNav,
  onSelectNav,
}: WorkspaceSidebarProps) {
  return (
    <aside className="collab-sidebar" aria-label="Workspace navigation">
      <div className="collab-sidebar__identity">
        <span className="collab-sidebar__monogram" aria-hidden="true">
          {studioWorkspace.initials}
        </span>
        <div className="collab-sidebar__identity-text">
          <span className="collab-sidebar__org">{studioWorkspace.name}</span>
          <span className="collab-sidebar__sub">
            {studioWorkspace.descriptor}
          </span>
        </div>
      </div>

      <div
        className="collab-sidebar__nav"
        role="tablist"
        aria-label="Workspace views"
      >
        {workspaceNavItems.map((item, index) => {
          const Icon = NAV_ICONS[item.id];
          const isSelected = item.id === activeNav;

          return (
            <button
              key={item.id}
              id={`ws-nav-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="workspace-preview-panel"
              tabIndex={isSelected ? 0 : -1}
              className={`collab-sidebar__item ${
                isSelected ? 'is-selected' : ''
              }`}
              onClick={() => onSelectNav(item.id)}
              onKeyDown={(e) =>
                handleTabListKeyDown(
                  e,
                  workspaceNavItems,
                  index,
                  'ws-nav-',
                  onSelectNav,
                )
              }
            >
              <span className="collab-sidebar__item-left">
                <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{item.label}</span>
              </span>
              {item.count ? (
                <span className="collab-sidebar__count">{item.count}</span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="collab-sidebar__footer">
        <span className="collab-sidebar__dot" aria-hidden="true" />
        <span>Connected FOSTER Desktop</span>
      </div>
    </aside>
  );
}
