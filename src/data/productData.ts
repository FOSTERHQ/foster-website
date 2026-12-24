export type ProductPillarId =
  | 'communication'
  | 'collaboration'
  | 'meetings'
  | 'productivity'
  | 'security';

export interface ProductPillar {
  id: ProductPillarId;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: readonly string[];
}

export const productEcosystemOverview = {
  eyebrow: 'Product Ecosystem',
  title: 'One unified desktop ecosystem instead of disconnected tools.',
  description:
    'FOSTER is a unified desktop application ecosystem where individuals, startups, teams, and organizations bring everyday communication, shared collaboration, live meetings, and structured work together.',
} as const;

export type EcosystemAreaId =
  | 'communication'
  | 'collaboration'
  | 'meetings'
  | 'productivity';

export interface EcosystemArea {
  id: EcosystemAreaId;
  index: string;
  title: string;
  headline: string;
  summary: string;
  capabilities: readonly string[];
  tone: 'light' | 'dark' | 'obsidian';
  layout: 'wide' | 'compact';
}

export const ecosystemContextPillars = [
  {
    label: 'What FOSTER is',
    detail:
      'A dedicated desktop application unifying team conversations, shared workspaces, calls, and organized workflows.',
  },
  {
    label: 'Who it serves',
    detail:
      'Built to adapt cleanly for individuals, focused teams, growing startups, and multi-department organizations.',
  },
  {
    label: 'Why one ecosystem',
    detail:
      'Keep context linked from initial message to meeting decision and final deliverable without switching disconnected apps.',
  },
] as const;

export const ecosystemFlowSteps = [
  'Conversations',
  'Shared Workspaces',
  'Live Meetings',
  'Organized Execution',
] as const;

export const ecosystemAreas: readonly EcosystemArea[] = [
  {
    id: 'communication',
    index: '01',
    title: 'Communication',
    headline: 'Structured conversations across people and teams.',
    summary:
      'Connect directly with colleagues, manage incoming message requests, and keep group or organization-wide discussions organized by context.',
    capabilities: [
      'Direct messaging',
      'Message requests',
      'Group conversations',
      'Organization channels',
    ],
    tone: 'light',
    layout: 'wide',
  },
  {
    id: 'collaboration',
    index: '02',
    title: 'Collaboration',
    headline: 'Shared spaces built around how teams work.',
    summary:
      'Organize departments, project groups, and cross-functional workspaces so shared knowledge and coordination stay aligned.',
    capabilities: [
      'Teams and departments',
      'Workspaces',
      'Group collaboration',
      'Project coordination',
    ],
    tone: 'dark',
    layout: 'compact',
  },
  {
    id: 'meetings',
    index: '03',
    title: 'Meetings',
    headline: 'Live voice and video connected to your work.',
    summary:
      'Move effortlessly between ongoing threads and live voice conversations, video meetings, and coordinated team discussions.',
    capabilities: [
      'Voice conversations',
      'Video meetings',
      'Team discussions',
      'Meeting coordination',
    ],
    tone: 'obsidian',
    layout: 'compact',
  },
  {
    id: 'productivity',
    index: '04',
    title: 'Productivity',
    headline: 'Turn shared context into structured follow-through.',
    summary:
      'Keep files, tasks, notifications, and connected workflows unified alongside the conversations and meetings that drive them.',
    capabilities: [
      'File sharing',
      'Task and project organization',
      'Notifications',
      'Connected workflows',
    ],
    tone: 'light',
    layout: 'wide',
  },
];

export const productPillars: readonly ProductPillar[] = [
  {
    id: 'communication',
    eyebrow: 'Communication',
    title: 'Clear channels for focused conversations.',
    summary:
      'Organize team discussions by project, department or topic without losing context across fragmented threads.',
    highlights: [
      'Structured team channels and direct conversations',
      'Clear hierarchy that reduces notification noise',
      'Fast search across messages and shared context',
    ],
  },
  {
    id: 'collaboration',
    eyebrow: 'Collaboration',
    title: 'Shared spaces where work stays aligned.',
    summary:
      'Connect teammates, files and ongoing decisions inside unified workspaces built for individuals, startups and enterprises.',
    highlights: [
      'Dedicated team spaces for cross-functional projects',
      'Shared context alongside everyday team updates',
      'Consistent permissions across internal and partner teams',
    ],
  },
  {
    id: 'meetings',
    eyebrow: 'Meetings',
    title: 'Purposeful audio and video sessions.',
    summary:
      'Move directly from discussion to live conversation with dependable meetings designed around real team cadence.',
    highlights: [
      'Instant team calls from active conversations',
      'Scheduled sessions with clear agendas and notes',
      'Built for hybrid, remote and in-room teams',
    ],
  },
  {
    id: 'productivity',
    eyebrow: 'Productivity',
    title: 'Turn discussion into steady progress.',
    summary:
      'Keep action items, shared milestones and follow-ups connected to the conversations that created them.',
    highlights: [
      'Clear next steps linked directly to team threads',
      'Calm, predictable workflows that minimize friction',
      'Lightweight status visibility without status meetings',
    ],
  },
  {
    id: 'security',
    eyebrow: 'Security',
    title: 'Dependable safeguards built for organizations.',
    summary:
      'Protect company conversations and workspace records with transparent governance and enterprise-ready controls.',
    highlights: [
      'Role-based workspace access and administration',
      'Consistent organizational policy enforcement',
      'Designed for security, reliability and audit clarity',
    ],
  },
];

export function getProductPillar(id: ProductPillarId): ProductPillar {
  const pillar = productPillars.find((item) => item.id === id);
  if (!pillar) {
    throw new Error(`Unknown product pillar: ${id}`);
  }
  return pillar;
}

export type CommunicationModeId =
  | 'channels'
  | 'direct'
  | 'groups'
  | 'requests';

export interface CommunicationMessage {
  initials: string;
  author: string;
  role: string;
  time: string;
  body: string;
  mutedAvatar?: boolean;
}

export interface CommunicationMode {
  id: CommunicationModeId;
  label: string;
  summary: string;
  headerTitle: string;
  headerMeta: string;
  contextBadge: string;
  footerLeft: string;
  footerRight: string;
  messages: readonly CommunicationMessage[];
  requestPreview?: {
    senderInitials: string;
    senderName: string;
    senderOrg: string;
    note: string;
  };
}

export const communicationModes: readonly CommunicationMode[] = [
  {
    id: 'channels',
    label: 'Organization channels',
    summary:
      'Organize team discussions by project, department, or topic with clear hierarchy that reduces notification noise.',
    headerTitle: '# product-engineering',
    headerMeta: 'Department channel • Quiet notifications',
    contextBadge: 'Structured topic',
    footerLeft: 'Indexed for fast message & context search',
    footerRight: 'Linked to Product Workspace',
    messages: [
      {
        initials: 'AL',
        author: 'Amira Lin',
        role: 'Product Lead',
        time: '09:30',
        body: 'Published the desktop navigation spec for review. Please keep feedback inside this channel thread so decisions stay searchable.',
      },
      {
        initials: 'MK',
        author: 'Marcus K.',
        role: 'Engineering',
        time: '09:44',
        body: 'Reviewed and synced with the engineering space. All keyboard focus rules and milestone follow-ups are attached.',
        mutedAvatar: true,
      },
    ],
  },
  {
    id: 'direct',
    label: 'Direct messaging',
    summary:
      'Hold focused one-to-one conversations without cluttering shared project channels or pulling in unrelated teammates.',
    headerTitle: 'Amira Lin',
    headerMeta: 'Direct conversation • Focused thread',
    contextBadge: '1 : 1 clarity',
    footerLeft: 'Direct context kept separate from team noise',
    footerRight: 'Ready for instant call',
    messages: [
      {
        initials: 'MK',
        author: 'Marcus K.',
        role: 'Engineering',
        time: '11:05',
        body: 'Do you want to align on the enterprise rollout notes before the afternoon team cadence?',
        mutedAvatar: true,
      },
      {
        initials: 'AL',
        author: 'Amira Lin',
        role: 'Product Lead',
        time: '11:08',
        body: 'Yes — shared the updated summary in your workspace. Let’s walk through the final checklist together.',
      },
    ],
  },
  {
    id: 'groups',
    label: 'Group conversations',
    summary:
      'Coordinate multi-person working discussions across teams for fast alignment without creating permanent channels.',
    headerTitle: 'Design, Engineering & Security',
    headerMeta: 'Group conversation • 4 teammates',
    contextBadge: 'Working group',
    footerLeft: 'Lightweight coordination across teams',
    footerRight: 'Shared files attached',
    messages: [
      {
        initials: 'SL',
        author: 'Sora L.',
        role: 'Design Systems',
        time: '14:12',
        body: 'Updated the monochrome surface hierarchy across desktop frames for dark and light views.',
      },
      {
        initials: 'NR',
        author: 'Nadia R.',
        role: 'Security',
        time: '14:18',
        body: 'Confirmed access permissions align with organization policy. Ready to share with the wider project workspace.',
        mutedAvatar: true,
      },
    ],
  },
  {
    id: 'requests',
    label: 'Message requests',
    summary:
      'Review incoming contact requests with clear sender context before admitting new conversations into your inbox.',
    headerTitle: 'Incoming message request',
    headerMeta: 'Inbox screening • Review before accepting',
    contextBadge: 'Controlled inbox',
    footerLeft: 'Protects team focus from unsolicited noise',
    footerRight: 'Organization policy enforced',
    messages: [],
    requestPreview: {
      senderInitials: 'DP',
      senderName: 'Dev Patel',
      senderOrg: 'Partner Onboarding Team',
      note: 'Hello — reaching out to coordinate shared workspace onboarding documentation and schedule a brief alignment call.',
    },
  },
];

export type CollaborationModeId =
  | 'workspaces'
  | 'departments'
  | 'groups'
  | 'coordination';

export interface CollaborationSpaceRow {
  name: string;
  scope: string;
  members: string;
  status: string;
  active?: boolean;
}

export interface CollaborationMode {
  id: CollaborationModeId;
  label: string;
  summary: string;
  headerTitle: string;
  headerMeta: string;
  contextBadge: string;
  spaces: readonly CollaborationSpaceRow[];
  sharedBrief: {
    title: string;
    detail: string;
    tags: readonly string[];
  };
  footerLeft: string;
  footerRight: string;
}

export const collaborationModes: readonly CollaborationMode[] = [
  {
    id: 'workspaces',
    label: 'Workspaces',
    summary:
      'Bring teammates, ongoing decisions, and shared resources together in dedicated environments built for focused delivery.',
    headerTitle: 'Product & Core Delivery',
    headerMeta: 'Shared workspace • Context & files unified',
    contextBadge: 'Unified space',
    spaces: [
      {
        name: 'Desktop Release Hub',
        scope: 'Cross-functional workspace',
        members: '18 members',
        status: 'Active',
        active: true,
      },
      {
        name: 'Customer Onboarding',
        scope: 'Shared partner space',
        members: '9 members',
        status: 'Synced',
      },
      {
        name: 'Design Architecture',
        scope: 'Component & UI systems',
        members: '6 members',
        status: 'Active',
      },
    ],
    sharedBrief: {
      title: 'Workspace Context · Desktop Rollout',
      detail:
        'Specifications, channel updates, and scheduled review notes stay linked together inside one shared workspace.',
      tags: ['Channel threads', 'Shared files', 'Permissions aligned'],
    },
    footerLeft: 'Built for individuals, startups, and enterprises',
    footerRight: 'Consistent workspace permissions',
  },
  {
    id: 'departments',
    label: 'Teams and departments',
    summary:
      'Mirror how your organization actually operates with structured spaces for engineering, product, operations, and leadership.',
    headerTitle: 'Organization Directory',
    headerMeta: 'Structured by team & department',
    contextBadge: 'Org structure',
    spaces: [
      {
        name: 'Product & Engineering',
        scope: '4 project spaces • 24 members',
        members: '24 members',
        status: 'Department',
        active: true,
      },
      {
        name: 'Design & Research',
        scope: '2 project spaces • 8 members',
        members: '8 members',
        status: 'Department',
      },
      {
        name: 'Security & Governance',
        scope: 'Policy & audit workspaces',
        members: '5 members',
        status: 'Department',
      },
    ],
    sharedBrief: {
      title: 'Department Alignment',
      detail:
        'Keep team ownership clear while allowing cross-department initiatives to share progress without duplicating files.',
      tags: ['Clear ownership', 'Scalable hierarchy', 'Clean visibility'],
    },
    footerLeft: 'Adapts from small teams to global organizations',
    footerRight: 'Role-based visibility',
  },
  {
    id: 'groups',
    label: 'Group collaboration',
    summary:
      'Spin up focused working groups for cross-team sprints, reviews, or external partner collaboration without cluttering org channels.',
    headerTitle: 'Cross-Team Working Group',
    headerMeta: 'Internal & partner collaboration',
    contextBadge: 'Shared group',
    spaces: [
      {
        name: 'Q4 Launch Readiness',
        scope: 'Product, Design & Engineering',
        members: '11 members',
        status: 'Coordinating',
        active: true,
      },
      {
        name: 'Enterprise Pilot Group',
        scope: 'External partner boundary enabled',
        members: '7 members',
        status: 'Scoped',
      },
      {
        name: 'Documentation Sprint',
        scope: 'Editorial & Product review',
        members: '5 members',
        status: 'Active',
      },
    ],
    sharedBrief: {
      title: 'Focused Group Boundaries',
      detail:
        'Collaborate cleanly across internal squads and approved external partners with consistent permissions.',
      tags: ['Scoped access', 'Shared updates', 'Zero channel sprawl'],
    },
    footerLeft: 'Consistent permissions for internal & partner teams',
    footerRight: 'Shared group context',
  },
  {
    id: 'coordination',
    label: 'Project coordination',
    summary:
      'Connect project milestones, team updates, and shared documents in one place so execution stays aligned with discussion.',
    headerTitle: 'Project Coordination View',
    headerMeta: 'Milestones synced with team spaces',
    contextBadge: 'Coordinated work',
    spaces: [
      {
        name: 'Desktop Client Architecture',
        scope: 'Milestone 2 · Interface review',
        members: '8 owners',
        status: 'On track',
        active: true,
      },
      {
        name: 'Workspace Access Governance',
        scope: 'Milestone 3 · Policy checks',
        members: '4 owners',
        status: 'In review',
      },
      {
        name: 'Team Onboarding Flow',
        scope: 'Milestone 4 · Release notes',
        members: '6 owners',
        status: 'Planned',
      },
    ],
    sharedBrief: {
      title: 'Continuous Coordination',
      detail:
        'Every project milestone links back to the conversations, decisions, and documents that shaped it.',
      tags: ['Linked threads', 'Milestone clarity', 'Shared accountability'],
    },
    footerLeft: 'Eliminates manual status-chasing across tools',
    footerRight: 'Synced to Productivity',
  },
];

export type MeetingModeId =
  | 'video'
  | 'voice'
  | 'discussions'
  | 'coordination';

export interface MeetingParticipant {
  initials: string;
  name: string;
  role: string;
  speaking?: boolean;
}

export interface MeetingMode {
  id: MeetingModeId;
  label: string;
  summary: string;
  sessionTitle: string;
  sessionType: string;
  participants: readonly MeetingParticipant[];
  agendaTitle: string;
  agendaItems: readonly string[];
  linkedChannel: string;
}

export const meetingModes: readonly MeetingMode[] = [
  {
    id: 'video',
    label: 'Video meetings',
    summary:
      'Move directly from active workspace threads into structured, face-to-face video meetings designed for hybrid and remote teams.',
    sessionTitle: 'Cross-Team Release Review',
    sessionType: 'Video meeting • 4 participants',
    participants: [
      { initials: 'AL', name: 'Amira Lin', role: 'Product Lead', speaking: true },
      { initials: 'MK', name: 'Marcus K.', role: 'Engineering' },
      { initials: 'SL', name: 'Sora L.', role: 'Design Systems' },
      { initials: 'NR', name: 'Nadia R.', role: 'Security' },
    ],
    agendaTitle: 'Linked Meeting Agenda',
    agendaItems: [
      'Review desktop workspace channel hierarchy',
      'Confirm role-based permission defaults',
      'Assign follow-up milestones in Productivity',
    ],
    linkedChannel: 'Started from #product-engineering',
  },
  {
    id: 'voice',
    label: 'Voice conversations',
    summary:
      'Jump into lightweight audio conversations with teammates whenever quick verbal clarity saves twenty back-and-forth messages.',
    sessionTitle: 'Design & Engineering Huddle',
    sessionType: 'Voice conversation • Lightweight audio',
    participants: [
      { initials: 'SL', name: 'Sora L.', role: 'Design Systems', speaking: true },
      { initials: 'MK', name: 'Marcus K.', role: 'Engineering' },
      { initials: 'JD', name: 'Jonas D.', role: 'Desktop Client' },
    ],
    agendaTitle: 'Conversation Context',
    agendaItems: [
      'Quick review of keyboard focus states',
      'Confirm monochrome surface contrast tokens',
      'Post decision summary back to thread',
    ],
    linkedChannel: 'Connected to Design Architecture space',
  },
  {
    id: 'discussions',
    label: 'Team discussions',
    summary:
      'Keep group alignment focused around clear topics with shared notes visible alongside participants in real time.',
    sessionTitle: 'Weekly Product Cadence',
    sessionType: 'Team discussion • Shared notes live',
    participants: [
      { initials: 'AL', name: 'Amira Lin', role: 'Product Lead', speaking: true },
      { initials: 'DP', name: 'Dev Patel', role: 'Onboarding' },
      { initials: 'NR', name: 'Nadia R.', role: 'Security' },
      { initials: 'JD', name: 'Jonas D.', role: 'Desktop Client' },
    ],
    agendaTitle: 'Live Discussion Notes',
    agendaItems: [
      'Enterprise onboarding milestones aligned',
      'Shared documentation linked in Release Hub',
      'Next check-in scheduled with team owners',
    ],
    linkedChannel: 'Synced to Weekly Cadence workspace',
  },
  {
    id: 'coordination',
    label: 'Meeting coordination',
    summary:
      'Schedule recurring team sessions with attached agendas, context links, and organized post-meeting follow-ups in one place.',
    sessionTitle: 'Upcoming Organization Sync',
    sessionType: 'Coordinated session • Agenda ready',
    participants: [
      { initials: 'AL', name: 'Amira Lin', role: 'Organizer' },
      { initials: 'MK', name: 'Marcus K.', role: 'Engineering' },
      { initials: 'SL', name: 'Sora L.', role: 'Design Systems' },
      { initials: 'NR', name: 'Nadia R.', role: 'Security' },
    ],
    agendaTitle: 'Pre-Session Preparation',
    agendaItems: [
      'Review attached Product-Brief.md beforehand',
      'Confirm open questions from #product-launch',
      'Auto-route action items to Productivity hub',
    ],
    linkedChannel: 'Coordinated inside Release Hub',
  },
];

export type ProductivityModeId =
  | 'tasks'
  | 'files'
  | 'notifications'
  | 'workflows';

export interface ProductivityMode {
  id: ProductivityModeId;
  label: string;
  summary: string;
  panelTitle: string;
  panelSubtitle: string;
  badge: string;
  items: readonly {
    title: string;
    meta: string;
    status: string;
    completed?: boolean;
  }[];
  footerNote: string;
}

export const productivityModes: readonly ProductivityMode[] = [
  {
    id: 'tasks',
    label: 'Task and project organization',
    summary:
      'Keep action items, shared milestones, and owners linked directly to the discussions that created them.',
    panelTitle: 'Project Milestones & Tasks',
    panelSubtitle: 'Linked to #product-engineering & Team Sync',
    badge: 'Organized progress',
    items: [
      {
        title: 'Finalize desktop channel navigation architecture',
        meta: 'Owner: Amira Lin • From #product-engineering',
        status: 'Completed',
        completed: true,
      },
      {
        title: 'Verify workspace permission presets across departments',
        meta: 'Owner: Nadia R. • From Release Alignment',
        status: 'In progress',
      },
      {
        title: 'Prepare cross-platform desktop rollout documentation',
        meta: 'Owner: Marcus K. • Linked to Release Hub',
        status: 'Scheduled',
      },
    ],
    footerNote: 'Clear status visibility without extra status meetings',
  },
  {
    id: 'files',
    label: 'File sharing',
    summary:
      'Organize project briefs, specifications, and reference documents directly inside your shared workspaces.',
    panelTitle: 'Shared Workspace Files',
    panelSubtitle: 'Indexed inside Release Hub & Project Spaces',
    badge: 'Shared context',
    items: [
      {
        title: 'FOSTER-Desktop-Architecture.pdf',
        meta: 'Shared by Amira Lin • Product & Engineering',
        status: 'Approved',
        completed: true,
      },
      {
        title: 'Team-Onboarding-Guide.md',
        meta: 'Shared by Dev Patel • Customer Onboarding',
        status: 'Updated 1h ago',
      },
      {
        title: 'Security-Governance-Checklist.pdf',
        meta: 'Shared by Nadia R. • Security & Governance',
        status: 'Verified',
        completed: true,
      },
    ],
    footerNote: 'Files stay attached to the teams and threads using them',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    summary:
      'Receive calm, structured alerts focused on direct mentions, decisions, and assigned work instead of constant pings.',
    panelTitle: 'Focused Notification Feed',
    panelSubtitle: 'Prioritized signals • Quiet channel defaults',
    badge: 'Low noise',
    items: [
      {
        title: 'Action item assigned in Release Alignment',
        meta: 'Security checklist ready for final confirmation',
        status: 'Priority',
      },
      {
        title: 'Direct reply from Amira Lin in #product-engineering',
        meta: 'Updated desktop spec attached to workspace',
        status: 'Unread',
      },
      {
        title: 'Weekly Team Cadence notes published',
        meta: '3 follow-ups synced to project milestones',
        status: 'Resolved',
        completed: true,
      },
    ],
    footerNote: 'Hierarchy that protects deep team focus',
  },
  {
    id: 'workflows',
    label: 'Connected workflows',
    summary:
      'Move smoothly from initial conversation to meeting alignment and finished deliverable inside one continuous desktop flow.',
    panelTitle: 'Connected Ecosystem Flow',
    panelSubtitle: 'Message → Meeting → File & Task execution',
    badge: 'End-to-end flow',
    items: [
      {
        title: '1. Thread started in #product-engineering',
        meta: 'Team raises desktop governance review topic',
        status: 'Captured',
        completed: true,
      },
      {
        title: '2. Instant video sync with shared agenda',
        meta: 'Decisions recorded directly in workspace notes',
        status: 'Aligned',
        completed: true,
      },
      {
        title: '3. Milestones & shared brief synced to Release Hub',
        meta: 'Owners notified with full thread context',
        status: 'Active',
      },
    ],
    footerNote: 'No context lost between separate productivity apps',
  },
];

export interface SecurityControl {
  id: 'access' | 'policy' | 'audit';
  label: string;
  summary: string;
  scope: string;
  status: string;
  controls: readonly string[];
}

export const securityControls: readonly SecurityControl[] = [
  {
    id: 'access',
    label: 'Role-based workspace access',
    summary:
      'Define clear administrative, member, and partner access boundaries across workspaces, channels, and shared resources.',
    scope: 'Workspace & team boundary',
    status: 'Enforced',
    controls: [
      'Granular member, lead, and administrator roles',
      'Scoped external partner collaboration spaces',
      'Consistent access controls across desktop sessions',
    ],
  },
  {
    id: 'policy',
    label: 'Organizational policy enforcement',
    summary:
      'Apply uniform governance policies across teams and departments without fragmenting how people collaborate day to day.',
    scope: 'Organization-wide rules',
    status: 'Active policy',
    controls: [
      'Centralized workspace creation and channel rules',
      'Controlled message request screening defaults',
      'Unified retention and workspace governance settings',
    ],
  },
  {
    id: 'audit',
    label: 'Audit clarity and reliability',
    summary:
      'Maintain transparent visibility over administrative actions, workspace membership changes, and desktop application governance.',
    scope: 'Governance & audit trail',
    status: 'Verified log',
    controls: [
      'Clear administrative change history per workspace',
      'Predictable permission reviews across teams',
      'Designed for dependable enterprise deployment',
    ],
  },
];
