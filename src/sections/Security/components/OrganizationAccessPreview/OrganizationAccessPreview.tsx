import { useEffect, useRef, useState } from 'react';
import { Building2, Users } from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import {
  organizationMembersPreview,
  organizationRoles,
} from '../../securityData';
import type { OrganizationRoleId } from '../../securityData';
import './OrganizationAccessPreview.css';

export function OrganizationAccessPreview() {
  const [selectedRoleId, setSelectedRoleId] =
    useState<OrganizationRoleId>('owner');
  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    organizationMembersPreview[0].id,
  );

  const scopeRef = useRef<HTMLDivElement>(null);
  const memberRef = useRef<HTMLDivElement>(null);
  const prevRoleRef = useRef<OrganizationRoleId>(selectedRoleId);
  const prevMemberRef = useRef<string>(selectedMemberId);

  const activeRole =
    organizationRoles.find((role) => role.id === selectedRoleId) ??
    organizationRoles[0];
  const activeMember =
    organizationMembersPreview.find((m) => m.id === selectedMemberId) ??
    organizationMembersPreview[0];

  useEffect(() => {
    if (prevRoleRef.current === selectedRoleId) {
      return;
    }
    prevRoleRef.current = selectedRoleId;
    const el = scopeRef.current;
    if (!el) return;
    return animatePanelFade(el);
  }, [selectedRoleId]);

  useEffect(() => {
    if (prevMemberRef.current === selectedMemberId) {
      return;
    }
    prevMemberRef.current = selectedMemberId;
    const el = memberRef.current;
    if (!el) return;
    return animatePanelFade(el);
  }, [selectedMemberId]);

  const handleSelectMember = (memberId: string, roleId: OrganizationRoleId) => {
    setSelectedMemberId(memberId);
    setSelectedRoleId(roleId);
  };

  return (
    <div className="sec-subblock sec-org">
      <div className="sec-subblock__split-head">
        <div className="sec-subblock__header">
          <TextMotion
            as="p"
            variant="eyebrow"
            className="sec-subblock__eyebrow"
          >
            Organization &amp; Access Control
          </TextMotion>
          <TextMotion as="h3" variant="heading" className="sec-subblock__title">
            Control that scales with your organization.
          </TextMotion>
          <TextMotion
            as="p"
            variant="paragraph"
            delay={0.1}
            className="sec-subblock__desc"
          >
            Future FOSTER organization workspaces distinguish clearly between
            organization-wide stewardship and day-to-day team access—so growing
            companies keep governance predictable without slowing teams down.
          </TextMotion>
        </div>

        <span className="sec-pill sec-pill--subtle" data-security-reveal>
          Illustrative role model · Northstar Studio
        </span>
      </div>

      <div className="sec-org__shell" data-security-reveal>
        <div className="sec-org__roles-bar">
          <span className="sec-org__roles-label">Select illustrative role</span>
          <div
            className="sec-org__roles-tablist"
            role="tablist"
            aria-label="Illustrative organization roles"
          >
            {organizationRoles.map((role, index) => {
              const isSelected = role.id === selectedRoleId;
              return (
                <button
                  key={role.id}
                  id={`sec-role-tab-${role.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="sec-role-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`sec-role-tab ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedRoleId(role.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      organizationRoles,
                      index,
                      'sec-role-tab-',
                      setSelectedRoleId,
                    )
                  }
                >
                  {role.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={scopeRef}
          id="sec-role-panel"
          role="tabpanel"
          aria-labelledby={`sec-role-tab-${activeRole.id}`}
          className="sec-org__scope-grid"
        >
          <div className="sec-scope-card sec-scope-card--lead">
            <p className="sec-scope-card__eyebrow">
              Planned Role Summary · {activeRole.label}
            </p>
            <h4 className="sec-scope-card__title">{activeRole.label}</h4>
            <p className="sec-scope-card__summary">{activeRole.summary}</p>
          </div>

          <div className="sec-scope-card">
            <div className="sec-scope-card__head">
              <Building2 size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Organization-wide access</span>
            </div>
            <ul className="sec-scope-card__list">
              {activeRole.orgWideScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sec-scope-card">
            <div className="sec-scope-card__head">
              <Users size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Team-level access</span>
            </div>
            <ul className="sec-scope-card__list">
              {activeRole.teamLevelScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sec-org__members-band">
          <div className="sec-org__members-col">
            <p className="sec-org__band-title">
              Illustrative Workspace Members
            </p>
            <div
              className="sec-member-buttons"
              role="region"
              aria-label="Illustrative workspace members"
            >
              {organizationMembersPreview.map((member) => {
                const isSelected = member.id === selectedMemberId;
                return (
                  <button
                    key={member.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={`sec-member-btn ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => handleSelectMember(member.id, member.roleId)}
                  >
                    <span className="sec-member-btn__avatar" aria-hidden="true">
                      {member.initials}
                    </span>
                    <span className="sec-member-btn__meta">
                      <strong>{member.name}</strong>
                      <span>
                        {member.department} · {member.roleId}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={memberRef} className="sec-member-inspector" aria-live="polite">
            <div className="sec-member-inspector__top">
              <span className="sec-member-inspector__name">
                {activeMember.name}
              </span>
              <span className="sec-pill sec-pill--inverse">
                {activeMember.roleId}
              </span>
            </div>
            <p className="sec-member-inspector__title">{activeMember.title}</p>
            <p className="sec-member-inspector__scope">
              <strong>Workspace scope:</strong> {activeMember.workspaceAccess}
            </p>
            <div className="sec-member-inspector__teams">
              {activeMember.teamAccess.map((space) => (
                <span key={space} className="sec-space-tag">
                  {space}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
