import { siteConfig } from '../../constants/siteConfig';

export interface FeaturesChapterLink {
  id: string;
  index: string;
  label: string;
  targetId: string;
}

export interface HeroEcosystemLayer {
  index: string;
  label: string;
  summary: string;
}

export type CommPreviewFilter = 'all' | 'direct' | 'requests';

export interface CommPreviewMessage {
  sender: string;
  role: string;
  time: string;
  body: string;
  attachment?: {
    name: string;
    meta: string;
  };
}

export interface CommPreviewConversation {
  id: string;
  title: string;
  kindLabel: string;
  filter: 'direct' | 'requests' | 'channel';
  contextLine: string;
  unread?: string;
  isRequest?: boolean;
  messages: readonly CommPreviewMessage[];
}

export type CollaborationViewId = 'departments' | 'groups' | 'membership';

export interface CollaborationTeamItem {
  id: string;
  name: string;
  department: string;
  channel: string;
  memberCount: string;
  summary: string;
}

export interface CollaborationMemberItem {
  name: string;
  team: string;
  role: 'Owner' | 'Team Lead' | 'Member' | 'Invited';
  status: string;
}

export type MeetingFeatureModeId =
  | 'video'
  | 'voice'
  | 'discussions'
  | 'coordination';

export interface MeetingParticipantTile {
  initials: string;
  name: string;
  role: string;
  speaking: boolean;
  audioState: string;
}

export interface MeetingFeatureMode {
  id: MeetingFeatureModeId;
  label: string;
  statusTag: string;
  sessionTitle: string;
  summary: string;
  agendaItems: readonly string[];
  participants: readonly MeetingParticipantTile[];
}

export type ProductivityViewId = 'tasks' | 'projects' | 'files' | 'workflows';
export type TaskFilterStatus = 'All' | 'To Do' | 'In Progress' | 'In Review';

export interface PlannedTaskItem {
  id: string;
  title: string;
  status: 'To Do' | 'In Progress' | 'In Review';
  assignee: string;
  sourceChannel: string;
  dueLabel: string;
}

export interface PlannedProjectItem {
  id: string;
  name: string;
  leadTeam: string;
  channelLink: string;
  stageLabel: string;
  summary: string;
}

export interface PlannedFileItem {
  name: string;
  folder: string;
  sharedIn: string;
  updated: string;
}

export interface PlannedWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export type SecurityRoleId = 'owner' | 'admin' | 'member' | 'guest';

export interface SecurityPermissionRow {
  capability: string;
  scopeNote: string;
  accessByRole: Record<SecurityRoleId, string>;
}

export type EcosystemHubNodeId =
  | 'communication'
  | 'collaboration'
  | 'meetings'
  | 'productivity'
  | 'governance';

export interface EcosystemHubNode {
  id: EcosystemHubNodeId;
  index: string;
  label: string;
  tagline: string;
  inputContext: string;
  coreAction: string;
  outputContext: string;
  sectionTarget: string;
}

/* ==========================================================================
   Section 1: Hero
   ========================================================================== */

export const featuresHeroData = {
  eyebrow: 'Platform Features',
  title: 'Everything your team needs. Connected in one place.',
  description:
    'From meaningful conversations to organized teamwork, FOSTER is designed to bring your entire working experience together.',
  primaryCta: {
    label: 'Explore the platform',
    targetId: 'features-communication',
  },
  secondaryCta: {
    label: 'Discover FOSTER',
    path: siteConfig.routes.about,
  },
  blueprintHeader: 'Conceptual Desktop Ecosystem',
  blueprintBadge: 'Planned Architecture',
  blueprintNote:
    'Visual marketing preview of planned FOSTER Desktop capabilities.',
} as const;

export const featuresChapterLinks: readonly FeaturesChapterLink[] = [
  {
    id: 'comm',
    index: '01',
    label: 'Communication',
    targetId: 'features-communication',
  },
  {
    id: 'collab',
    index: '02',
    label: 'Collaboration',
    targetId: 'features-collaboration',
  },
  {
    id: 'meetings',
    index: '03',
    label: 'Meetings',
    targetId: 'features-meetings',
  },
  {
    id: 'prod',
    index: '04',
    label: 'Productivity',
    targetId: 'features-productivity',
  },
  {
    id: 'sec',
    index: '05',
    label: 'Governance',
    targetId: 'features-security',
  },
  {
    id: 'eco',
    index: '06',
    label: 'Ecosystem',
    targetId: 'features-ecosystem',
  },
];

export const heroEcosystemLayers: readonly HeroEcosystemLayer[] = [
  {
    index: '01',
    label: 'Direct & Channel Communication',
    summary: '1:1 threads, screened message requests & topic channels',
  },
  {
    index: '02',
    label: 'Organization & Team Spaces',
    summary: 'Departments, cross-functional groups & workspace roles',
  },
  {
    index: '03',
    label: 'Voice & Video Meetings',
    summary: 'Scheduled sessions & team discussions tied to context',
  },
  {
    index: '04',
    label: 'Projects, Tasks & Shared Files',
    summary: 'Structured execution linked directly to conversations',
  },
];

/* ==========================================================================
   Section 2: Direct Communication
   ========================================================================== */

export const directCommunicationData = {
  eyebrow: '01 · Direct Communication',
  title: 'Focused messaging without inbox clutter.',
  description:
    'Designed to unite direct messaging, intentional message requests, focused one-to-one and group conversations, and clear file sharing inside a single structured space.',
  highlights: [
    {
      title: 'Direct messaging & 1:1 conversations',
      detail:
        'Calm one-to-one exchanges kept distinct from broad team channels.',
    },
    {
      title: 'Message requests screening',
      detail:
        'Review unfamiliar outreach calmly before admitting it to your primary inbox.',
    },
    {
      title: 'Group conversations & organization',
      detail:
        'Pinned views, unread focus, and intentional group threads by topic.',
    },
    {
      title: 'File sharing within conversations',
      detail:
        'Attach specifications, media, and team documents alongside ongoing discussion.',
    },
  ],
  previewLabel: 'Conceptual Messaging Interface · Visual Preview',
  conversations: [
    {
      id: 'channel-launch',
      title: '# product-launch',
      kindLabel: 'Organization Channel',
      filter: 'channel',
      contextLine: 'Northstar Studio · 14 members',
      unread: '2 updates',
      messages: [
        {
          sender: 'Elena Vance',
          role: 'Product Design',
          time: '09:42',
          body: 'Updated the desktop navigation flow and attached the revised onboarding specification for review.',
          attachment: {
            name: 'desktop-navigation-spec-v2.pdf',
            meta: 'Conceptual file attachment · 1.8 MB',
          },
        },
        {
          sender: 'Jordan Patel',
          role: 'Engineering',
          time: '09:48',
          body: 'Reviewed the folder structure—keeping this attached directly to the release checklist.',
        },
      ],
    },
    {
      id: 'dm-maya',
      title: 'Maya Lin',
      kindLabel: 'One-to-One Conversation',
      filter: 'direct',
      contextLine: 'Direct Message · Design Lead',
      messages: [
        {
          sender: 'Maya Lin',
          role: 'Product Design',
          time: '10:15',
          body: 'Are we keeping notification preferences grouped per workspace in the desktop settings draft?',
        },
        {
          sender: 'Samir Rao',
          role: 'Operations',
          time: '10:18',
          body: 'Yes—keeping team alerts separated from direct messages keeps focus predictable.',
        },
      ],
    },
    {
      id: 'group-sync',
      title: 'Design & Eng Sync',
      kindLabel: 'Group Conversation',
      filter: 'direct',
      contextLine: '4 participants · Shared initiative',
      messages: [
        {
          sender: 'Jordan Patel',
          role: 'Engineering',
          time: '11:04',
          body: 'Shared the sprint handoff deck below ahead of our afternoon sync.',
          attachment: {
            name: 'desktop-handoff-notes.md',
            meta: 'Conceptual thread document · Shared in group',
          },
        },
      ],
    },
    {
      id: 'req-alex',
      title: 'Alex Rivera',
      kindLabel: 'Message Request',
      filter: 'requests',
      contextLine: 'External collaborator · Pending review',
      unread: 'Request',
      isRequest: true,
      messages: [
        {
          sender: 'Alex Rivera',
          role: 'External Partner',
          time: 'Yesterday',
          body: 'Hi team — sharing our draft review notes for next week’s joint documentation planning session.',
        },
      ],
    },
  ] as readonly CommPreviewConversation[],
} as const;

/* ==========================================================================
   Section 3: Teams & Collaboration
   ========================================================================== */

export const teamCollaborationData = {
  eyebrow: '02 · Teams & Collaboration',
  title: 'Workspaces built around how organizations operate.',
  description:
    'Connect organization workspaces, departments, group collaboration, team communication spaces, member invitations, and clear roles in one shared structure.',
  capabilities: [
    'Organization workspaces uniting every department',
    'Structured teams and specialized departments',
    'Cross-functional group collaboration spaces',
    'Dedicated team communication spaces',
    'Controlled member invitations & onboarding status',
    'Transparent roles and team-level permissions',
  ],
  workspaceName: 'Northstar Studio',
  workspaceTagline: 'Conceptual Organization Workspace',
  teams: [
    {
      id: 'product-design',
      name: 'Product Design',
      department: 'Design Department',
      channel: '#design-critique',
      memberCount: '6 members',
      summary: 'Interface architecture, visual systems, and desktop UX drafts.',
    },
    {
      id: 'core-engineering',
      name: 'Platform Engineering',
      department: 'Engineering Department',
      channel: '#platform-build',
      memberCount: '11 members',
      summary: 'Desktop shell stability, messaging delivery, and workspace state.',
    },
    {
      id: 'operations',
      name: 'Studio Operations',
      department: 'Operations Department',
      channel: '#ops-planning',
      memberCount: '4 members',
      summary: 'Team readiness, onboarding processes, and schedule coordination.',
    },
  ] as readonly CollaborationTeamItem[],
  groups: [
    {
      id: 'launch-group',
      name: 'Desktop Readiness Group',
      department: 'Cross-Department Group',
      channel: '#launch-coordination',
      memberCount: 'Design + Eng + Ops',
      summary: 'Shared space linking milestone conversations directly to deliverables.',
    },
    {
      id: 'systems-guild',
      name: 'Monochrome UI Guild',
      department: 'Shared Working Group',
      channel: '#ui-patterns',
      memberCount: '5 contributors',
      summary: 'Typography tokens, accessible contrast checks, and layout patterns.',
    },
  ] as readonly CollaborationTeamItem[],
  members: [
    {
      name: 'Elena Vance',
      team: 'Product Design',
      role: 'Owner',
      status: 'Full organization & workspace controls',
    },
    {
      name: 'Jordan Patel',
      team: 'Platform Engineering',
      role: 'Team Lead',
      status: 'Manages engineering channels & project milestones',
    },
    {
      name: 'Maya Lin',
      team: 'Product Design',
      role: 'Member',
      status: 'Participates in team spaces & design files',
    },
    {
      name: 'Chris Morgan',
      team: 'Studio Operations',
      role: 'Invited',
      status: 'Conceptual pending workspace invitation',
    },
  ] as readonly CollaborationMemberItem[],
} as const;

/* ==========================================================================
   Section 4: Meetings & Calls
   ========================================================================== */

export const meetingsFeaturesData = {
  eyebrow: '03 · Meetings & Calls',
  title: 'Real-time voice and video connected to your work.',
  description:
    'Planned voice channels, video meetings, collaborative team discussions, and structured meeting coordination—anchored inside the same workspace as your messages.',
  roadmapNotice:
    'Planned Desktop Capability · Audio & video capabilities are in development and not yet publicly released.',
  modes: [
    {
      id: 'video',
      label: 'Video Meetings',
      statusTag: 'Planned Video Session',
      sessionTitle: 'Weekly Desktop Experience Alignment',
      summary:
        'Clean multi-participant video layouts designed to prioritize clear focus over visual clutter.',
      agendaItems: [
        'Walk through conceptual workspace navigation updates',
        'Review shared documentation feedback from #product-launch',
        'Confirm owners for next milestone tasks',
      ],
      participants: [
        {
          initials: 'EV',
          name: 'Elena Vance',
          role: 'Design',
          speaking: true,
          audioState: 'Speaking',
        },
        {
          initials: 'JP',
          name: 'Jordan Patel',
          role: 'Engineering',
          speaking: false,
          audioState: 'Listening',
        },
        {
          initials: 'ML',
          name: 'Maya Lin',
          role: 'UX',
          speaking: false,
          audioState: 'Muted',
        },
        {
          initials: 'SR',
          name: 'Samir Rao',
          role: 'Operations',
          speaking: false,
          audioState: 'Listening',
        },
      ],
    },
    {
      id: 'voice',
      label: 'Voice Meetings',
      statusTag: 'Planned Audio Room',
      sessionTitle: 'Engineering Quick Sync',
      summary:
        'Lightweight voice rooms intended for fast verbal alignment without leaving active tasks.',
      agendaItems: [
        'Check workspace build milestones without scheduling overhead',
        'Resolve cross-team questions directly from thread context',
      ],
      participants: [
        {
          initials: 'JP',
          name: 'Jordan Patel',
          role: 'Engineering',
          speaking: true,
          audioState: 'Audio active',
        },
        {
          initials: 'SR',
          name: 'Samir Rao',
          role: 'Operations',
          speaking: false,
          audioState: 'Connected',
        },
        {
          initials: 'EV',
          name: 'Elena Vance',
          role: 'Design',
          speaking: false,
          audioState: 'Muted',
        },
        {
          initials: 'ML',
          name: 'Maya Lin',
          role: 'UX',
          speaking: false,
          audioState: 'Connected',
        },
      ],
    },
    {
      id: 'discussions',
      label: 'Team Discussions',
      statusTag: 'Planned Collaboration',
      sessionTitle: 'Architecture Review Space',
      summary:
        'Combine structured voice conversation with shared team notes and member context.',
      agendaItems: [
        'Pair live call context with organized discussion points',
        'Keep every team participant aligned inside one shared view',
      ],
      participants: [
        {
          initials: 'ML',
          name: 'Maya Lin',
          role: 'UX',
          speaking: true,
          audioState: 'Presenting notes',
        },
        {
          initials: 'EV',
          name: 'Elena Vance',
          role: 'Design',
          speaking: false,
          audioState: 'Following along',
        },
        {
          initials: 'JP',
          name: 'Jordan Patel',
          role: 'Engineering',
          speaking: false,
          audioState: 'Connected',
        },
        {
          initials: 'SR',
          name: 'Samir Rao',
          role: 'Operations',
          speaking: false,
          audioState: 'Recording actions',
        },
      ],
    },
    {
      id: 'coordination',
      label: 'Meeting Coordination',
      statusTag: 'Planned Organization',
      sessionTitle: 'Release Preparation Check-In',
      summary:
        'Organize attendance, agendas, and follow-up outcomes directly between workspace members.',
      agendaItems: [
        'Publish session outline inside team channels prior to joining',
        'Turn session outcomes into clear follow-up tasks',
      ],
      participants: [
        {
          initials: 'SR',
          name: 'Samir Rao',
          role: 'Operations',
          speaking: true,
          audioState: 'Coordinating',
        },
        {
          initials: 'EV',
          name: 'Elena Vance',
          role: 'Design',
          speaking: false,
          audioState: 'Confirmed',
        },
        {
          initials: 'JP',
          name: 'Jordan Patel',
          role: 'Engineering',
          speaking: false,
          audioState: 'Confirmed',
        },
        {
          initials: 'ML',
          name: 'Maya Lin',
          role: 'UX',
          speaking: false,
          audioState: 'Confirmed',
        },
      ],
    },
  ] as readonly MeetingFeatureMode[],
} as const;

/* ==========================================================================
   Section 5: Productivity & Workflows
   ========================================================================== */

export const productivityFeaturesData = {
  eyebrow: '04 · Productivity & Workflows',
  title: 'Daily tasks, projects, and shared files in one rhythm.',
  description:
    'Connect task organization, project collaboration, shared workspace files, and team workflows directly to the conversations where decisions are made.',
  tasks: [
    {
      id: 'task-1',
      title: 'Finalize desktop sidebar & navigation layout',
      status: 'In Progress',
      assignee: 'Elena Vance',
      sourceChannel: '#design-critique',
      dueLabel: 'Stage 02 · Active',
    },
    {
      id: 'task-2',
      title: 'Align department role permission presets',
      status: 'In Review',
      assignee: 'Jordan Patel',
      sourceChannel: '#platform-build',
      dueLabel: 'Stage 02 · Review',
    },
    {
      id: 'task-3',
      title: 'Organize onboarding checklist for new workspaces',
      status: 'To Do',
      assignee: 'Samir Rao',
      sourceChannel: '#ops-planning',
      dueLabel: 'Upcoming',
    },
    {
      id: 'task-4',
      title: 'Curate monochrome component accessibility audit',
      status: 'In Progress',
      assignee: 'Maya Lin',
      sourceChannel: '#ui-patterns',
      dueLabel: 'Stage 02 · Active',
    },
  ] as readonly PlannedTaskItem[],
  projects: [
    {
      id: 'proj-desktop',
      name: 'FOSTER Desktop Architecture',
      leadTeam: 'Platform Engineering',
      channelLink: '#platform-build',
      stageLabel: 'Core Foundation',
      summary:
        'Uniting messaging threads, team spaces, and task views into one cohesive desktop shell.',
    },
    {
      id: 'proj-workspace',
      name: 'Workspace Onboarding Flow',
      leadTeam: 'Product Design',
      channelLink: '#design-critique',
      stageLabel: 'Design Iteration',
      summary:
        'Simplifying how organizations structure teams, invite members, and establish roles.',
    },
    {
      id: 'proj-workflow',
      name: 'Connected File Organization',
      leadTeam: 'Studio Operations',
      channelLink: '#launch-coordination',
      stageLabel: 'Planning Draft',
      summary:
        'Keeping shared files indexed alongside projects instead of buried in old threads.',
    },
  ] as readonly PlannedProjectItem[],
  files: [
    {
      name: 'FOSTER-Desktop-Spec.pdf',
      folder: 'Product Specs',
      sharedIn: '#product-launch',
      updated: 'Conceptual File Preview',
    },
    {
      name: 'Workspace-Role-Matrix.md',
      folder: 'Governance Drafts',
      sharedIn: '#ops-planning',
      updated: 'Conceptual File Preview',
    },
    {
      name: 'Desktop-Interface-Flows.fig',
      folder: 'Design Assets',
      sharedIn: '#design-critique',
      updated: 'Conceptual File Preview',
    },
    {
      name: 'Team-Onboarding-Outline.docx',
      folder: 'Shared Briefs',
      sharedIn: '#launch-coordination',
      updated: 'Conceptual File Preview',
    },
  ] as readonly PlannedFileItem[],
  workflowSteps: [
    {
      step: '01',
      title: 'Conversation',
      detail: 'Ideas and requirements originate inside a 1:1 thread or team channel.',
    },
    {
      step: '02',
      title: 'Task Ownership',
      detail: 'Clear action items capture responsible members and target stages.',
    },
    {
      step: '03',
      title: 'Shared Files',
      detail: 'Documents attached in context stay grouped with the related project.',
    },
    {
      step: '04',
      title: 'Team Visibility',
      detail: 'Progress updates stay clear across teams without duplicate status chasing.',
    },
  ] as readonly PlannedWorkflowStep[],
} as const;

/* ==========================================================================
   Section 6: Security & Organization
   ========================================================================== */

export const securityFeaturesData = {
  eyebrow: '05 · Security & Organization',
  title: 'Clear structure and privacy-focused product design.',
  description:
    'Built around explicit organization-level governance, clear member roles, purposeful permission management, structured workspaces, and respectful privacy defaults.',
  pillars: [
    {
      title: 'Organization-level management',
      detail:
        'Centralized workspace visibility distinguishing administrative responsibilities from daily work.',
    },
    {
      title: 'Member roles & permissions',
      detail:
        'Scoped Owner, Admin, Member, and Guest boundaries designed to prevent accidental access drift.',
    },
    {
      title: 'Structured workspaces',
      detail:
        'Predictable separation across departments, shared project rooms, and private threads.',
    },
    {
      title: 'Privacy-focused product design',
      detail:
        'Intentional controls over profile discoverability, message request screening, and personal notification quiet hours.',
    },
  ],
  roles: [
    { id: 'owner', label: 'Owner' },
    { id: 'admin', label: 'Admin' },
    { id: 'member', label: 'Member' },
    { id: 'guest', label: 'Guest' },
  ] as const,
  permissions: [
    {
      capability: 'Organization-level management',
      scopeNote: 'Workspace structure & top-level governance boundaries',
      accessByRole: {
        owner: 'Full organization scope',
        admin: 'Delegated workspace scope',
        member: 'Standard workspace visibility',
        guest: 'Not accessible',
      },
    },
    {
      capability: 'Member invitations & role assignment',
      scopeNote: 'Managing who joins departments and project spaces',
      accessByRole: {
        owner: 'Invite & assign all roles',
        admin: 'Invite & manage team roles',
        member: 'Request teammate invites',
        guest: 'No invitation rights',
      },
    },
    {
      capability: 'Permission & channel boundaries',
      scopeNote: 'Visibility across public, department & private spaces',
      accessByRole: {
        owner: 'Configure default policies',
        admin: 'Configure team channel rules',
        member: 'Create & manage own threads',
        guest: 'Explicitly assigned channels only',
      },
    },
    {
      capability: 'Privacy & message request defaults',
      scopeNote: 'Personal control over outreach & presence visibility',
      accessByRole: {
        owner: 'User-controlled privacy',
        admin: 'User-controlled privacy',
        member: 'User-controlled privacy',
        guest: 'Restricted outreach · Request queue',
      },
    },
  ] as readonly SecurityPermissionRow[],
  honestyNote:
    'Conceptual governance model illustrating planned role separation. Specific technical safeguards will be documented only when implemented and verified.',
} as const;

/* ==========================================================================
   Section 7: One Connected Ecosystem
   ========================================================================== */

export const connectedEcosystemData = {
  eyebrow: '06 · One Connected Ecosystem',
  title: 'Every capability reinforces the next.',
  description:
    'Communication, collaboration, meetings, productivity, and governance operate as parts of one continuous cycle rather than separate tools.',
  nodes: [
    {
      id: 'communication',
      index: '01',
      label: 'Direct & Channel Communication',
      tagline: 'Where questions and decisions start.',
      inputContext: 'Direct messages, screened requests, or department channel topics.',
      coreAction: 'Exchange focused messages with files and team context attached.',
      outputContext: 'Elevates complex topics smoothly into a shared team workspace or quick call.',
      sectionTarget: 'features-communication',
    },
    {
      id: 'collaboration',
      index: '02',
      label: 'Teams & Collaboration',
      tagline: 'Where people organize around shared purpose.',
      inputContext: 'Active discussions needing sustained multi-person ownership.',
      coreAction: 'Group work under departments, cross-team spaces, and clear roles.',
      outputContext: 'Keeps channels, sessions, and projects anchored inside one organization.',
      sectionTarget: 'features-collaboration',
    },
    {
      id: 'meetings',
      index: '03',
      label: 'Meetings & Calls',
      tagline: 'Where async threads turn into real-time clarity.',
      inputContext: 'Design reviews, blockers, or scheduled team check-ins.',
      coreAction: 'Connect over planned voice or video sessions alongside workspace context.',
      outputContext: 'Captures outcomes directly back into tasks, notes, and team channels.',
      sectionTarget: 'features-meetings',
    },
    {
      id: 'productivity',
      index: '04',
      label: 'Productivity & Workflows',
      tagline: 'Where discussion becomes steady progress.',
      inputContext: 'Decisions from channels, team groups, and aligned sessions.',
      coreAction: 'Track structured tasks, project milestones, and shared folders cleanly.',
      outputContext: 'Feeds visible progress updates back to every team member.',
      sectionTarget: 'features-productivity',
    },
    {
      id: 'governance',
      index: '05',
      label: 'Security & Organization',
      tagline: 'Where clear roles keep work dependable.',
      inputContext: 'Expanding teams, external outreach, and multi-department workspaces.',
      coreAction: 'Maintain intentional role limits, workspace structure, and privacy choices.',
      outputContext: 'Protects clarity across conversations, files, and projects.',
      sectionTarget: 'features-security',
    },
  ] as readonly EcosystemHubNode[],
} as const;

/* ==========================================================================
   Section 8: Final CTA
   ========================================================================== */

export const featuresCtaData = {
  eyebrow: 'Continue Exploring',
  title: 'Bring your work together with FOSTER.',
  description:
    'Discover a more connected way for people and teams to communicate and collaborate.',
  primaryCta: {
    label: 'Explore Products',
    path: siteConfig.routes.products,
  },
  secondaryCta: {
    label: 'Discover FOSTER',
    path: siteConfig.routes.about,
  },
  availabilityNote:
    'FOSTER Desktop is currently in development. Platform status is tracked transparently on the Download roadmap.',
} as const;
