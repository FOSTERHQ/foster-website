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
