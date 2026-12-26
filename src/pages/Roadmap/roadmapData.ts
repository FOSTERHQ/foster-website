import { siteConfig } from '../../constants/siteConfig';

export type RoadmapStatus =
  | 'Exploring'
  | 'Planned'
  | 'In Development'
  | 'In Preparation'
  | 'Completed';

export type RoadmapCategory =
  | 'Platform Foundation'
  | 'Communication Experience'
  | 'Team Collaboration'
  | 'Meetings and Calls'
  | 'Productivity Ecosystem'
  | 'Desktop Application';

export interface RoadmapItem {
  id: string;
  index: string;
  title: string;
  description: string;
  category: RoadmapCategory;
  status: RoadmapStatus;
  highlights?: readonly string[];
  relatedRoute: string;
  relatedLabel: string;
}

export interface RoadmapStatusDefinition {
  status: RoadmapStatus;
  summary: string;
}

export interface ProductVisionPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  roleInEcosystem: string;
}

export interface DevelopmentPrincipleRow {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export interface PlatformEvolutionArea {
  id: string;
  index: string;
  area: string;
  focusLabel: string;
  description: string;
  connectsTo: string;
}

/* ==========================================================================
   Section 1: Roadmap Hero
   ========================================================================== */

export const roadmapHeroData = {
  eyebrow: 'Product Roadmap',
  title: 'Building the future of connected work.',
  description:
    'Explore the direction of FOSTER as we work toward a more connected experience for communication, collaboration and productivity.',
  primaryCta: {
    label: 'Explore Features',
    path: siteConfig.routes.features,
  },
  secondaryCta: {
    label: 'Explore Changelog',
    path: siteConfig.routes.changelog,
  },
  visualTitle: 'Long-Term Product Direction',
  visualBadge: 'Non-Binding Direction',
  visualNote:
    'Directional roadmap indicating current focus areas—not confirmed release dates or delivery guarantees.',
} as const;

/* ==========================================================================
   Section 2: Product Vision
   ========================================================================== */

export const productVisionData = {
  eyebrow: 'Product Vision',
  title: 'One ecosystem. Designed to bring work together.',
  description:
    'FOSTER is being shaped around connecting everyday team communication directly to spaces, live sessions, tasks, and a focused desktop home—rather than fragmenting work across disconnected applications.',
  pillars: [
    {
      id: 'vision-comm',
      index: '01',
      title: 'Connected communication',
      summary:
        'Uniting direct 1:1 threads, screened message requests, and organized topic discussions.',
      roleInEcosystem: 'Planned communication core linking people calmly.',
    },
    {
      id: 'vision-collab',
      index: '02',
      title: 'Organized collaboration',
      summary:
        'Grounding work inside persistent spaces where context and decisions remain visible.',
      roleInEcosystem: 'Connects channels directly to projects and groups.',
    },
    {
      id: 'vision-org',
      index: '03',
      title: 'Team & organization management',
      summary:
        'Clear structures for departments, invitations, member roles, and workspace boundaries.',
      roleInEcosystem: 'Supports growing businesses without clutter.',
    },
    {
      id: 'vision-meetings',
      index: '04',
      title: 'Meetings and discussions',
      summary:
        'Voice and video rooms designed directly alongside ongoing written threads.',
      roleInEcosystem: 'In exploration as an integrated conversation layer.',
    },
    {
      id: 'vision-productivity',
      index: '05',
      title: 'Productivity and workflows',
      summary:
        'Tasks, shared resources, and project follow-through tied straight back to discussions.',
      roleInEcosystem: 'Reduces manual copying between chat and trackers.',
    },
    {
      id: 'vision-desktop',
      index: '06',
      title: 'Dedicated desktop experience',
      summary:
        'A focused desktop environment starting with Windows prior to broader OS expansion.',
      roleInEcosystem: 'Intended home uniting the full FOSTER workflow.',
    },
  ] as readonly ProductVisionPillar[],
} as const;

/* ==========================================================================
   Section 3 & 4: Development Roadmap & Status System
   ========================================================================== */

export const ROADMAP_STATUSES: readonly RoadmapStatus[] = [
  'Exploring',
  'Planned',
  'In Development',
  'In Preparation',
  'Completed',
];

export const roadmapStatusDefinitions: readonly RoadmapStatusDefinition[] = [
  {
    status: 'Exploring',
    summary:
      'Early product discovery, UX prototyping, and scope evaluation prior to active engineering.',
  },
  {
    status: 'Planned',
    summary:
      'Committed architectural direction queued across FOSTER’s ecosystem roadmap.',
  },
  {
    status: 'In Development',
    summary:
      'Active design and engineering work currently underway across platform and web layers.',
  },
  {
    status: 'In Preparation',
    summary:
      'Foundational integration, refinement, and validation ahead of broader availability.',
  },
  {
    status: 'Completed',
    summary:
      'Marked Completed only when a milestone is verified and publicly released.',
  },
];

export const roadmapItems: readonly RoadmapItem[] = [
  {
    id: 'area-platform-foundation',
    index: '01',
    title: 'Core Platform Foundation & Design System',
    description:
      'Establishing shared product architecture, cohesive Poppins monochrome UI conventions, accessibility standards, and smooth public showcase navigation.',
    category: 'Platform Foundation',
    status: 'In Development',
    highlights: [
      'Core platform architecture and modular component structure',
      'Consistent product foundation across Products, Features, Solutions, Resources & Changelog',
      'User experience structure grounded in WCAG 2.2 accessibility conventions',
      'Shared monochrome design system tokens and motion choreography',
    ],
    relatedRoute: siteConfig.routes.products,
    relatedLabel: 'Inspect platform architecture',
  },
  {
    id: 'area-communication-experience',
    index: '02',
    title: 'Communication Experience & Inbox Clarity',
    description:
      'Structuring focused direct messaging, screened message requests, multi-person group conversations, and organized inbox sections cleanly.',
    category: 'Communication Experience',
    status: 'Planned',
    highlights: [
      'Calm 1:1 direct messaging separate from broad channels',
      'Intentional message requests triage for external or unfamiliar outreach',
      'Organized group conversations and topical channel threads',
      'Unified conversation organization and inline attachment context',
    ],
    relatedRoute: `${siteConfig.routes.features}#features-communication`,
    relatedLabel: 'Preview communication direction',
  },
  {
    id: 'area-team-collaboration',
    index: '03',
    title: 'Team Collaboration & Organization Workspaces',
    description:
      'Building structural foundations for organization-level workspaces, specialized departments, controlled invitations, and clear role separation.',
    category: 'Team Collaboration',
    status: 'In Development',
    highlights: [
      'Multi-team organization workspaces bridging departments and shared pods',
      'Structured department and working-group spaces',
      'Thoughtful member invitation and onboarding models',
      'Clear Owner, Admin, Member, and scoped Guest role boundaries',
    ],
    relatedRoute: `${siteConfig.routes.solutions}#growing-businesses`,
    relatedLabel: 'View team & organization solutions',
  },
  {
    id: 'area-meetings-calls',
    index: '04',
    title: 'Meetings, Voice Rooms & Video Discussions',
    description:
      'Exploring lightweight audio rooms and focused multi-participant video sessions connected directly inside the workspace conversations they support.',
    category: 'Meetings and Calls',
    status: 'Exploring',
    highlights: [
      'Friction-free voice communication channels for fast verbal alignment',
      'Distraction-free monochrome video meetings experience',
      'Connected team discussions with inline topic notes',
      'Meeting coordination linked directly back to team workflows',
    ],
    relatedRoute: `${siteConfig.routes.features}#features-meetings`,
    relatedLabel: 'Inspect meetings concept',
  },
  {
    id: 'area-productivity-ecosystem',
    index: '05',
    title: 'Productivity, Files & Connected Workflows',
    description:
      'Preparing cohesive workflows connecting tasks, cross-team projects, shared folders, and thoughtful notifications straight to team threads.',
    category: 'Productivity Ecosystem',
    status: 'In Preparation',
    highlights: [
      'Clear task organization with status stages and owners',
      'Cross-functional project collaboration views',
      'Organized shared workspace resources & folder indexing',
      'Connected workflows reducing context switching across tools',
    ],
    relatedRoute: `${siteConfig.routes.features}#features-productivity`,
    relatedLabel: 'Inspect productivity preview',
  },
  {
    id: 'area-desktop-application',
    index: '06',
    title: 'FOSTER Desktop Application (Windows First)',
    description:
      'Preparing a dedicated native desktop workspace prioritizing Windows as the initial distribution target while structuring cross-module integration.',
    category: 'Desktop Application',
    status: 'In Preparation',
    highlights: [
      'Dedicated desktop application separated clearly from this marketing site',
      'Windows-first engineering priority before assessing macOS/Linux scope',
      'Focused desktop ergonomics built for full-day team communication',
      'Unified integration tying messaging, workspaces, and workflows together',
    ],
    relatedRoute: siteConfig.routes.download,
    relatedLabel: 'Review Download roadmap',
  },
];

/* ==========================================================================
   Section 5: Development Principles
   ========================================================================== */

export const roadmapPrinciplesData = {
  eyebrow: 'Guiding Philosophy',
  title: 'Built with purpose. Designed to evolve.',
  description:
    'FOSTER’s product direction rests on practical engineering and design commitments rather than chasing bloated feature checklists.',
  principles: [
    {
      id: 'simplicity',
      index: '01',
      title: 'Simplicity',
      summary:
        'Removing visual clutter and unnecessary workflow friction so daily work feels focused from the moment teams open a workspace.',
    },
    {
      id: 'connected',
      index: '02',
      title: 'Connected experiences',
      summary:
        'Designing conversations, spaces, meetings, and execution together so context flows forward instead of getting trapped in isolated tabs.',
    },
    {
      id: 'reliable',
      index: '03',
      title: 'Reliable collaboration',
      summary:
        'Prioritizing predictable state, steady day-to-day workflows, and clear communication over experimental distractions.',
    },
    {
      id: 'thoughtful',
      index: '04',
      title: 'Thoughtful design',
      summary:
        'Applying disciplined monochrome typography, clear spacing, and human-centered ergonomics tailored for long working sessions.',
    },
    {
      id: 'accessibility',
      index: '05',
      title: 'Accessibility',
      summary:
        'Ensuring semantic structure, high monochrome contrast, keyboard accessibility, and reduced-motion support from day one.',
    },
    {
      id: 'performance',
      index: '06',
      title: 'Performance',
      summary:
        'Keeping interfaces crisp, responsive, and considerate of system resources across varying hardware specifications.',
    },
    {
      id: 'organization',
      index: '07',
      title: 'Organization and flexibility',
      summary:
        'Adapting cleanly from independent solo work and agile startups to multi-department organizations without forcing heavy rigidity.',
    },
  ] as readonly DevelopmentPrincipleRow[],
} as const;

/* ==========================================================================
   Section 6: Platform Evolution
   ========================================================================== */

export const platformEvolutionData = {
  eyebrow: 'Ecosystem Evolution',
  title: 'How core product areas evolve together.',
  description:
    'Inspect how each pillar matures alongside the others so messaging, workspaces, sessions, and execution reinforce one unified desktop experience.',
  areas: [
    {
      id: 'evo-comm',
      index: '01',
      area: 'Communication',
      focusLabel: 'Conversational Spine',
      description:
        'Clean direct threads, message screening, and topic channels establish the conversational starting line for every workspace action.',
      connectsTo:
        'Hands context smoothly into Collaboration Spaces & Live Meetings.',
    },
    {
      id: 'evo-collab',
      index: '02',
      area: 'Collaboration',
      focusLabel: 'Organizational Structure',
      description:
        'Workspaces, departments, and clear team roles organize people around lasting initiatives without burying threads.',
      connectsTo: 'Anchors team Meetings, Projects, and Shared Files.',
    },
    {
      id: 'evo-meetings',
      index: '03',
      area: 'Meetings',
      focusLabel: 'Synchronous Alignment',
      description:
        'Planned voice and video rooms sit directly next to written discussion so calls start with full context and leave clear outcomes.',
      connectsTo: 'Outputs decisions back into Channels & Productivity Tasks.',
    },
    {
      id: 'evo-prod',
      index: '04',
      area: 'Productivity',
      focusLabel: 'Execution Clarity',
      description:
        'Tasks, project progress, and organized shared files convert active conversations and calls into visible forward motion.',
      connectsTo: 'Surfaces real status inside the Desktop Workspace.',
    },
    {
      id: 'evo-desktop',
      index: '05',
      area: 'Desktop Experience',
      focusLabel: 'Unified Home',
      description:
        'A dedicated desktop application (beginning with Windows) designed to bring all four modules under one calm, cohesive roof.',
      connectsTo: 'Unites everyday focus without browser-tab sprawl.',
    },
  ] as readonly PlatformEvolutionArea[],
} as const;

/* ==========================================================================
   Section 7: Community Feedback
   ========================================================================== */

export const communityFeedbackData = {
  eyebrow: 'Open Input',
  title: 'Help shape what comes next.',
  description:
    'We believe better collaboration starts by understanding how people work. Share your thoughts and help inform the direction of FOSTER.',
  ctaLabel: 'Share Your Feedback',
  ctaPath: siteConfig.routes.contact,
  transparencyNote:
    'Feedback is reviewed directly via the FOSTER Contact page rather than a public upvoting database or automated ticket board.',
} as const;

/* ==========================================================================
   Section 8: Final CTA
   ========================================================================== */

export const roadmapCtaData = {
  eyebrow: 'Follow Development',
  title: 'The future of work is better connected.',
  description:
    'Discover the FOSTER ecosystem and follow its journey as it evolves.',
  primaryCta: {
    label: 'Explore Products',
    path: siteConfig.routes.products,
  },
  secondaryCta: {
    label: 'View Changelog',
    path: siteConfig.routes.changelog,
  },
  statusNote:
    'Product vision items remain subject to ongoing refinement. Check Download (/download) for desktop availability updates.',
} as const;
