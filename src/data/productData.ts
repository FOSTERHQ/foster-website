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
  title: 'One connected workspace for teams at every scale.',
  description:
    'FOSTER brings messaging, shared workspaces, structured meetings, everyday productivity and enterprise security into one coherent platform.',
} as const;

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
