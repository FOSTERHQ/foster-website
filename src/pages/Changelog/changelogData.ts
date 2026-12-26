import { siteConfig } from '../../constants/siteConfig';

export type ChangelogStatus =
  | 'In Development'
  | 'In Preparation'
  | 'Planned'
  | 'Announced';

export type ChangelogCategory =
  | 'Product'
  | 'Communication'
  | 'Collaboration'
  | 'Desktop Application'
  | 'Website'
  | 'Improvements';

export interface ChangelogEntry {
  id: string;
  title: string;
  date: string;
  category: ChangelogCategory;
  status: ChangelogStatus;
  description: string;
  version?: string;
  highlights?: readonly string[];
}

export interface DevelopmentStatusCardItem {
  status: ChangelogStatus;
  index: string;
  summary: string;
}

export interface DevelopmentPrincipleItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

/* ==========================================================================
   Section 1: Changelog Hero
   ========================================================================== */

export const changelogHeroData = {
  eyebrow: 'Development Changelog',
  title: "Progress, updates and what's evolving.",
  description:
    'Follow the journey of FOSTER as we build a more connected communication and collaboration experience.',
  primaryActionLabel: 'Browse update timeline',
  secondaryActionLabel: 'View Desktop Status',
  secondaryActionPath: siteConfig.routes.download,
  cardTitle: 'Transparent Build Cadence',
  cardBadge: 'Ongoing Milestones',
  tracks: [
    {
      label: 'Website & Marketing Showcase',
      status: 'In Development' as ChangelogStatus,
      detail: 'Interactive product, solutions & resource routes',
    },
    {
      label: 'Desktop Application (Windows First)',
      status: 'In Preparation' as ChangelogStatus,
      detail: 'Desktop foundations prior to public installer availability',
    },
    {
      label: 'Core Platform Capabilities',
      status: 'Planned' as ChangelogStatus,
      detail: 'Messaging, team spaces, calls, tasks & org roles',
    },
  ],
  cardFootnote:
    'Entries reflect current project milestones rather than released public desktop versions.',
} as const;

/* ==========================================================================
   Section 2: Development Status Definitions
   ========================================================================== */

export const developmentStatusCards: readonly DevelopmentStatusCardItem[] = [
  {
    status: 'In Development',
    index: '01',
    summary:
      'Active work currently being designed, engineered, and tested across the FOSTER platform.',
  },
  {
    status: 'In Preparation',
    index: '02',
    summary:
      'Architecture, specifications, and foundational pieces actively moving toward active implementation.',
  },
  {
    status: 'Planned',
    index: '03',
    summary:
      'Scoped product capabilities aligned on FOSTER’s ecosystem architecture without active release timelines yet.',
  },
  {
    status: 'Announced',
    index: '04',
    summary:
      'Publicly shared brand direction, strategic platform decisions, and core project milestones.',
  },
];

/* ==========================================================================
   Section 3 & 4: Update Categories & Chronological Milestones
   ========================================================================== */

export const CHANGELOG_CATEGORIES: readonly ChangelogCategory[] = [
  'Product',
  'Communication',
  'Collaboration',
  'Desktop Application',
  'Website',
  'Improvements',
];

export const CHANGELOG_STATUSES: readonly ChangelogStatus[] = [
  'In Development',
  'In Preparation',
  'Planned',
  'Announced',
];

export const changelogEntries: readonly ChangelogEntry[] = [
  {
    id: 'website-experience-development',
    title: 'Website experience development',
    date: 'Active Milestone · Stage 08',
    category: 'Website',
    status: 'In Development',
    description:
      'Expanding the FOSTER marketing showcase across Products, Features, Solutions, Resources Hub, and this transparent Changelog.',
    highlights: [
      'Launched interactive client-side resource search and FAQ accordions on /resources',
      'Added dedicated /features and /solutions capability walkthroughs using conceptual UI previews',
      'Expanded static route pre-metadata manifests across public pages',
    ],
  },
  {
    id: 'ui-accessibility-scroll-improvements',
    title: 'Accessible UI, typography & scroll refinements',
    date: 'Active Milestone · Stage 07',
    category: 'Improvements',
    status: 'In Development',
    description:
      'Refining global Poppins typography tokens, keyboard focus indicators, overlapping sticky footer reveal mechanics, and reduced-motion safeguards across desktop and mobile.',
    highlights: [
      'Synchronized Lenis smooth wheel navigation with GSAP ScrollTrigger transitions',
      'Added keyboard focus reveal guards across overlapping sections and footer links',
      'Audited responsive zero-overflow layout rules from 320px to 1920px viewports',
    ],
  },
  {
    id: 'windows-desktop-client-prep',
    title: 'Windows desktop application foundation',
    date: 'Milestone Track · Stage 06',
    category: 'Desktop Application',
    status: 'In Preparation',
    description:
      'Focusing initial desktop planning and interface architecture around Windows as the first planned native desktop target before considering additional operating systems.',
    highlights: [
      'Aligned dedicated workspace window ergonomics with monochrome design tokens',
      'Published honest Coming Soon status communication on /download without premature installers',
    ],
  },
  {
    id: 'workspace-collaboration-architecture',
    title: 'Team spaces & organization collaboration architecture',
    date: 'Milestone Track · Stage 05',
    category: 'Collaboration',
    status: 'In Development',
    description:
      'Shaping how startups, growing businesses, and larger organizations separate departments, multi-team spaces, member invitations, and ongoing projects.',
    highlights: [
      'Modeled department hubs linked seamlessly to dedicated team channels',
      'Established conceptual Owner, Admin, Member, and scoped Guest role boundaries',
    ],
  },
  {
    id: 'communication-ecosystem-planning',
    title: 'Communication ecosystem planning',
    date: 'Planning Milestone · Stage 04',
    category: 'Communication',
    status: 'Planned',
    description:
      'Structured planning for direct 1:1 conversations, screened message requests, group threads, topic channels, and inline context file sharing.',
    highlights: [
      'Designed intentional message request triage before unknown outreach reaches primary inbox',
      'Unified attachment previews inside active threads to minimize file hunting',
    ],
  },
  {
    id: 'meetings-calls-scoping',
    title: 'Voice rooms, video sessions & discussion notes scoping',
    date: 'Planning Milestone · Stage 03',
    category: 'Product',
    status: 'Planned',
    description:
      'Defining how planned audio rooms, multi-participant video meetings, and shared session agendas connect directly inside existing workspace channels.',
    highlights: [
      'Prioritized focused discussion clarity over distracting call overlays',
      'Mapped agenda checklists and follow-up actions back to team channels',
    ],
  },
  {
    id: 'privacy-first-governance-prep',
    title: 'Privacy preferences & access clarity preparation',
    date: 'Foundation Milestone · Stage 02',
    category: 'Product',
    status: 'In Preparation',
    description:
      'Drafting transparent user privacy settings—profile discoverability, message request preferences, and quiet notifications—alongside organizational governance boundaries.',
    highlights: [
      'Documented honest draft website legal policies (/privacy-policy, /terms-of-service, /cookie-policy)',
      'Avoided premature technical or compliance claims prior to verification',
    ],
  },
  {
    id: 'initial-platform-direction',
    title: 'Initial platform direction',
    date: 'Foundation Milestone · Stage 01',
    category: 'Product',
    status: 'Announced',
    description:
      'Introduced FOSTER around a clear objective: uniting workplace communication, team collaboration, meetings, and daily productivity in one calm monochrome environment.',
    highlights: [
      'Defined core identity: "FOSTER — Work better. Grow together."',
      'Established five foundational platform pillars across individuals, startups, teams, and enterprises',
    ],
  },
];

/* ==========================================================================
   Section 6: Development Approach
   ========================================================================== */

export const developmentApproachData = {
  eyebrow: 'Engineering & Product Principles',
  title: 'Built thoughtfully. Improved continuously.',
  description:
    'Every update across FOSTER is guided by practical clarity, intentional pacing, and attention to the fundamentals teams rely on daily.',
  pillars: [
    {
      id: 'usability',
      index: '01',
      title: 'Product usability',
      description:
        'Minimizing unnecessary visual friction so individuals and teams find what matters immediately.',
    },
    {
      id: 'communication',
      index: '02',
      title: 'Communication experience',
      description:
        'Separating calm direct exchanges, screened outreach, and team channels cleanly.',
    },
    {
      id: 'collaboration',
      index: '03',
      title: 'Team collaboration',
      description:
        'Keeping departments, shared project context, and group spaces connected under one roof.',
    },
    {
      id: 'desktop',
      index: '04',
      title: 'Desktop experience',
      description:
        'Designing around focused desktop ergonomics starting deliberately with Windows.',
    },
    {
      id: 'performance',
      index: '05',
      title: 'Performance',
      description:
        'Keeping interfaces responsive, code-split cleanly, and respectful of user hardware.',
    },
    {
      id: 'accessibility',
      index: '06',
      title: 'Accessibility',
      description:
        'Maintaining high monochrome contrast, semantic structure, keyboard paths, and reduced-motion fallbacks.',
    },
    {
      id: 'reliability',
      index: '07',
      title: 'Reliability',
      description:
        'Building predictable navigation, transparent product status updates, and honest communication over hype.',
    },
  ] as readonly DevelopmentPrincipleItem[],
} as const;

/* ==========================================================================
   Section 7: Final CTA
   ========================================================================== */

export const changelogCtaData = {
  eyebrow: 'Continue Following',
  title: 'Be part of the FOSTER journey.',
  description:
    'Explore the platform, discover its direction and follow its development.',
  primaryCta: {
    label: 'Explore Products',
    path: siteConfig.routes.products,
  },
  secondaryCta: {
    label: 'Explore Resources Hub',
    path: siteConfig.routes.resources,
  },
  statusNote:
    'Follow desktop platform updates via Download (/download) or browse documentation guides inside Resources (/resources).',
} as const;

export function filterChangelogEntries(
  entries: readonly ChangelogEntry[],
  query: string,
  category: 'All' | ChangelogCategory,
  status: 'All' | ChangelogStatus,
): ChangelogEntry[] {
  const normalized = query.trim().toLowerCase();

  return entries.filter((entry) => {
    if (category !== 'All' && entry.category !== category) {
      return false;
    }
    if (status !== 'All' && entry.status !== status) {
      return false;
    }
    if (!normalized) {
      return true;
    }

    const inHighlights =
      entry.highlights?.some((h) => h.toLowerCase().includes(normalized)) ??
      false;

    return (
      entry.title.toLowerCase().includes(normalized) ||
      entry.description.toLowerCase().includes(normalized) ||
      entry.category.toLowerCase().includes(normalized) ||
      entry.status.toLowerCase().includes(normalized) ||
      inHighlights
    );
  });
}
