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
