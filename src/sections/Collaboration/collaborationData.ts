export type WorkspaceNavId =
  | 'overview'
  | 'teams'
  | 'projects'
  | 'resources'
  | 'members'
  | 'settings';

export interface WorkspaceNavItem {
  id: WorkspaceNavId;
  label: string;
  count?: string;
}

export interface StudioMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  teamId: StudioTeamId;
  projects: readonly string[];
  mutedAvatar?: boolean;
}

export type StudioTeamId =
  | 'product-design'
  | 'engineering'
  | 'marketing'
  | 'operations';

export interface StudioTeam {
  id: StudioTeamId;
  name: string;
  department: string;
  description: string;
  memberCount: number;
  channel: string;
  projects: readonly string[];
  contextSummary: string;
  members: readonly {
    initials: string;
    name: string;
    role: string;
  }[];
}

export type StudioProjectId =
  | 'website-redesign'
  | 'workspace-navigation'
  | 'launch-editorial';

export interface ProjectTaskItem {
  id: string;
  title: string;
  status: 'Completed' | 'In progress' | 'In review' | 'Planned';
  owner: string;
  ownerInitials: string;
  discussionRef: string;
  detail: string;
  resource: string;
}

export interface StudioProject {
  id: StudioProjectId;
  name: string;
  description: string;
  teamId: StudioTeamId;
  teamName: string;
  status: string;
  channel: string;
  participants: readonly {
    initials: string;
    name: string;
    role: string;
  }[];
  tasks: readonly ProjectTaskItem[];
  recentUpdates: readonly {
    author: string;
    initials: string;
    time: string;
    note: string;
  }[];
  resources: readonly {
    name: string;
    kind: string;
    updated: string;
  }[];
}

export interface ConnectedContextLink {
  step: string;
  category: 'People' | 'Workspaces' | 'Teams' | 'Projects' | 'Discussions';
  entity: string;
  detail: string;
}

export interface CollaborationActivityItem {
  id: string;
  person: string;
  initials: string;
  role: string;
  team: string;
  project: string;
  discussion: string;
  summary: string;
  resource: string;
  time: string;
}

export const collaborationIntro = {
  eyebrow: '02 / Collaboration',
  title: 'Great work happens together.',
  description:
    'Bring people, teams, and projects into one connected workspace. Give everyone a clearer way to collaborate, coordinate, and move work forward.',
} as const;

export const studioWorkspace = {
  name: 'Northstar Studio',
  initials: 'NS',
  descriptor: 'Organization Workspace',
  description:
    'Product, engineering, marketing, and operations aligned inside one shared studio environment.',
} as const;

export const workspaceNavItems: readonly WorkspaceNavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'teams', label: 'Teams', count: '4' },
  { id: 'projects', label: 'Projects', count: '3' },
  { id: 'resources', label: 'Shared resources', count: '5' },
  { id: 'members', label: 'Members', count: '12' },
  { id: 'settings', label: 'Settings' },
];

export const studioTeams: readonly StudioTeam[] = [
  {
    id: 'product-design',
    name: 'Product Design',
    department: 'Design Department',
    description:
      'Shapes interface systems, product architecture, and cohesive user journeys across studio initiatives.',
    memberCount: 6,
    channel: '#design-systems',
    projects: ['Website Redesign', 'Workspace Navigation'],
    contextSummary:
      'Design critiques, component specifications, and responsive reviews live directly alongside project milestones.',
    members: [
      { initials: 'EV', name: 'Elena Vance', role: 'Design Lead' },
      { initials: 'ST', name: 'Sora Takahashi', role: 'Systems Designer' },
      { initials: 'LM', name: 'Liam Mercer', role: 'Product Designer' },
      { initials: 'MB', name: 'Maya Brooks', role: 'UX Writer' },
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    department: 'Core Technology',
    description:
      'Builds reliable application foundations, frontend architecture, and shared component systems.',
    memberCount: 9,
    channel: '#eng-architecture',
    projects: ['Workspace Navigation', 'Website Redesign'],
    contextSummary:
      'Technical decisions, pull-request reviews, and release checklists stay linked to active product workspaces.',
    members: [
      { initials: 'MC', name: 'Marcus Chen', role: 'Principal Engineer' },
      { initials: 'JD', name: 'Jonas Lind', role: 'Frontend Architect' },
      { initials: 'AR', name: 'Amira Rahman', role: 'Platform Engineer' },
      { initials: 'DK', name: 'Devon Kim', role: 'QA Lead' },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    department: 'Brand & Communications',
    description:
      'Crafts clear product messaging, editorial launches, and customer-facing product documentation.',
    memberCount: 5,
    channel: '#launch-editorial',
    projects: ['Launch Editorial Brief', 'Website Redesign'],
    contextSummary:
      'Campaign narratives and release drafts stay connected to product updates without chasing status docs.',
    members: [
      { initials: 'NP', name: 'Nadia Patel', role: 'Editorial Lead' },
      { initials: 'TH', name: 'Theo Harris', role: 'Product Marketing' },
      { initials: 'CL', name: 'Clara Lopez', role: 'Content Strategist' },
    ],
  },
  {
    id: 'operations',
    name: 'Operations',
    department: 'Studio Operations',
    description:
      'Coordinates cross-team planning, partner onboarding, and predictable delivery across workspaces.',
    memberCount: 4,
    channel: '#studio-operations',
    projects: ['Launch Editorial Brief', 'Workspace Navigation'],
    contextSummary:
      'Cross-department handoffs, access governance, and studio cadences remain transparent to every lead.',
    members: [
      { initials: 'RK', name: 'Rohan Kapoor', role: 'Operations Lead' },
      { initials: 'HB', name: 'Hannah Berg', role: 'Partner Readiness' },
      { initials: 'OA', name: 'Omar Al-Mansoor', role: 'Program Coordinator' },
    ],
  },
];

export const studioProjects: readonly StudioProject[] = [
  {
    id: 'website-redesign',
    name: 'Website Redesign',
    description:
      'Establish a monochrome editorial marketing experience showcasing the unified FOSTER desktop ecosystem.',
    teamId: 'product-design',
    teamName: 'Product Design',
    status: 'Active · Design & Build',
    channel: '#website-redesign',
    participants: [
      { initials: 'EV', name: 'Elena Vance', role: 'Design Lead' },
      { initials: 'ST', name: 'Sora Takahashi', role: 'Systems Designer' },
      { initials: 'MC', name: 'Marcus Chen', role: 'Engineering Liaison' },
      { initials: 'NP', name: 'Nadia Patel', role: 'Editorial Review' },
    ],
    tasks: [
      {
        id: 'review-website',
        title: 'Review current website',
        status: 'Completed',
        owner: 'Elena Vance',
        ownerInitials: 'EV',
        discussionRef: '#website-redesign · Audit thread',
        detail:
          'Completed full structural and typography audit across existing marketing pages; findings attached for Engineering and Editorial review.',
        resource: 'Site-Audit-Summary.md',
      },
      {
        id: 'design-direction',
        title: 'Finalize design direction',
        status: 'Completed',
        owner: 'Sora Takahashi',
        ownerInitials: 'ST',
        discussionRef: '#design-systems · Monochrome spec',
        detail:
          'Confirmed Obsidian, Pure White, and Graphite visual hierarchy with Poppins fluid scale and section rhythm.',
        resource: 'Monochrome-Direction-v2.pdf',
      },
      {
        id: 'component-library',
        title: 'Prepare component library',
        status: 'In review',
        owner: 'Marcus Chen',
        ownerInitials: 'MC',
        discussionRef: '#eng-architecture · UI components',
        detail:
          'Refined reusable Button, Container, Logo, and SectionHeading components with keyboard accessibility and design tokens.',
        resource: 'UI-Component-Contracts.md',
      },
      {
        id: 'responsive-layouts',
        title: 'Complete responsive layouts',
        status: 'In progress',
        owner: 'Elena Vance',
        ownerInitials: 'EV',
        discussionRef: '#website-redesign · Breakpoints',
        detail:
          'Coordinating Collaboration, Meetings, and Productivity section previews across mobile, tablet, and widescreen viewports.',
        resource: 'Responsive-Layout-Grid.pdf',
      },
    ],
    recentUpdates: [
      {
        author: 'Elena Vance',
        initials: 'EV',
        time: '18m ago',
        note: 'Shared updated Collaboration Experience preview layout in #website-redesign for Engineering feedback.',
      },
      {
        author: 'Nadia Patel',
        initials: 'NP',
        time: '1h ago',
        note: 'Confirmed editorial headlines across Team Directory and Project Coordination panels.',
      },
    ],
    resources: [
      {
        name: 'Monochrome-Direction-v2.pdf',
        kind: 'Design Specification',
        updated: 'Today · 10:15',
      },
      {
        name: 'Site-Audit-Summary.md',
        kind: 'Research Notes',
        updated: 'Yesterday',
      },
      {
        name: 'UI-Component-Contracts.md',
        kind: 'Engineering Brief',
        updated: '2 days ago',
      },
    ],
  },
  {
    id: 'workspace-navigation',
    name: 'Workspace Navigation',
    description:
      'Align desktop sidebar hierarchy, keyboard switching, and team space discovery across Northstar Studio.',
    teamId: 'engineering',
    teamName: 'Engineering',
    status: 'In review · Frontend Architecture',
    channel: '#eng-architecture',
    participants: [
      { initials: 'MC', name: 'Marcus Chen', role: 'Principal Engineer' },
      { initials: 'JD', name: 'Jonas Lind', role: 'Frontend Architect' },
      { initials: 'ST', name: 'Sora Takahashi', role: 'Systems Designer' },
    ],
    tasks: [
      {
        id: 'nav-structure',
        title: 'Define workspace sidebar structure',
        status: 'Completed',
        owner: 'Jonas Lind',
        ownerInitials: 'JD',
        discussionRef: '#eng-architecture · Navigation',
        detail:
          'Mapped Overview, Teams, Projects, Shared resources, and Members into a single accessible navigation rail.',
        resource: 'Sidebar-Hierarchy.md',
      },
      {
        id: 'keyboard-focus',
        title: 'Verify keyboard navigation states',
        status: 'In review',
        owner: 'Marcus Chen',
        ownerInitials: 'MC',
        discussionRef: '#eng-architecture · Accessibility',
        detail:
          'Tested arrow-key switching, focus-visible contrast on dark surfaces, and Escape dismissal behavior.',
        resource: 'Focus-Verification-Checklist.md',
      },
      {
        id: 'mobile-adaptation',
        title: 'Refine tablet and mobile workspace layout',
        status: 'In progress',
        owner: 'Sora Takahashi',
        ownerInitials: 'ST',
        discussionRef: '#design-systems · Adaptive shell',
        detail:
          'Converted the desktop sidebar into a responsive top switcher below 1024px to preserve reading space.',
        resource: 'Mobile-Workspace-Shell.pdf',
      },
    ],
    recentUpdates: [
      {
        author: 'Jonas Lind',
        initials: 'JD',
        time: '42m ago',
        note: 'Verified zero horizontal overflow across 375px and 430px viewports in workspace preview.',
      },
    ],
    resources: [
      {
        name: 'Sidebar-Hierarchy.md',
        kind: 'Architecture Spec',
        updated: 'Today · 09:20',
      },
      {
        name: 'Focus-Verification-Checklist.md',
        kind: 'Accessibility Notes',
        updated: 'Yesterday',
      },
    ],
  },
  {
    id: 'launch-editorial',
    name: 'Launch Editorial Brief',
    description:
      'Coordinate messaging consistency across Marketing, Product Design, and Operations ahead of workspace rollout.',
    teamId: 'marketing',
    teamName: 'Marketing',
    status: 'Planned · Messaging Alignment',
    channel: '#launch-editorial',
    participants: [
      { initials: 'NP', name: 'Nadia Patel', role: 'Editorial Lead' },
      { initials: 'TH', name: 'Theo Harris', role: 'Product Marketing' },
      { initials: 'RK', name: 'Rohan Kapoor', role: 'Operations Lead' },
    ],
    tasks: [
      {
        id: 'messaging-pillars',
        title: 'Align ecosystem messaging pillars',
        status: 'Completed',
        owner: 'Nadia Patel',
        ownerInitials: 'NP',
        discussionRef: '#launch-editorial · Copy review',
        detail:
          'Standardized calm, plain-language copy across Communication, Collaboration, and Productivity sections.',
        resource: 'Messaging-Guide.md',
      },
      {
        id: 'partner-readiness',
        title: 'Review partner onboarding notes',
        status: 'In progress',
        owner: 'Rohan Kapoor',
        ownerInitials: 'RK',
        discussionRef: '#studio-operations · Onboarding',
        detail:
          'Preparing shared workspace guidance for startups and multi-department teams evaluating FOSTER.',
        resource: 'Partner-Rollout-Notes.pdf',
      },
      {
        id: 'release-calendar',
        title: 'Confirm studio review schedule',
        status: 'Planned',
        owner: 'Theo Harris',
        ownerInitials: 'TH',
        discussionRef: '#launch-editorial · Schedule',
        detail:
          'Coordinating cross-department sign-off session inside the weekly FOSTER meeting cadence.',
        resource: 'Studio-Review-Agenda.md',
      },
    ],
    recentUpdates: [
      {
        author: 'Rohan Kapoor',
        initials: 'RK',
        time: '2h ago',
        note: 'Linked operations onboarding checklist directly to #launch-editorial.',
      },
    ],
    resources: [
      {
        name: 'Messaging-Guide.md',
        kind: 'Editorial Guide',
        updated: 'Yesterday',
      },
      {
        name: 'Partner-Rollout-Notes.pdf',
        kind: 'Operations Brief',
        updated: '3 days ago',
      },
    ],
  },
];

export const sharedResourcesList = [
  {
    name: 'Monochrome-Direction-v2.pdf',
    team: 'Product Design',
    project: 'Website Redesign',
    updated: 'Today · 10:15',
  },
  {
    name: 'Sidebar-Hierarchy.md',
    team: 'Engineering',
    project: 'Workspace Navigation',
    updated: 'Today · 09:20',
  },
  {
    name: 'UI-Component-Contracts.md',
    team: 'Engineering',
    project: 'Website Redesign',
    updated: '2 days ago',
  },
  {
    name: 'Messaging-Guide.md',
    team: 'Marketing',
    project: 'Launch Editorial Brief',
    updated: 'Yesterday',
  },
  {
    name: 'Partner-Rollout-Notes.pdf',
    team: 'Operations',
    project: 'Launch Editorial Brief',
    updated: '3 days ago',
  },
] as const;

export const studioMembersList: readonly StudioMember[] = [
  {
    id: 'elena',
    initials: 'EV',
    name: 'Elena Vance',
    role: 'Design Lead',
    teamId: 'product-design',
    projects: ['Website Redesign', 'Workspace Navigation'],
  },
  {
    id: 'marcus',
    initials: 'MC',
    name: 'Marcus Chen',
    role: 'Principal Engineer',
    teamId: 'engineering',
    projects: ['Workspace Navigation', 'Website Redesign'],
    mutedAvatar: true,
  },
  {
    id: 'sora',
    initials: 'ST',
    name: 'Sora Takahashi',
    role: 'Systems Designer',
    teamId: 'product-design',
    projects: ['Website Redesign', 'Workspace Navigation'],
  },
  {
    id: 'nadia',
    initials: 'NP',
    name: 'Nadia Patel',
    role: 'Editorial Lead',
    teamId: 'marketing',
    projects: ['Launch Editorial Brief', 'Website Redesign'],
    mutedAvatar: true,
  },
  {
    id: 'rohan',
    initials: 'RK',
    name: 'Rohan Kapoor',
    role: 'Operations Lead',
    teamId: 'operations',
    projects: ['Launch Editorial Brief'],
  },
  {
    id: 'jonas',
    initials: 'JD',
    name: 'Jonas Lind',
    role: 'Frontend Architect',
    teamId: 'engineering',
    projects: ['Workspace Navigation'],
    mutedAvatar: true,
  },
];

export const workspaceSettingsItems = [
  {
    label: 'Workspace identity',
    value: 'Northstar Studio (northstar.foster)',
    note: 'Primary organization space for internal teams and scoped project groups.',
  },
  {
    label: 'Team space visibility',
    value: 'Department-scoped by default',
    note: 'Teams maintain focused channels while cross-functional spaces stay open to assigned members.',
  },
  {
    label: 'Project-to-discussion linking',
    value: 'Enabled across all active projects',
    note: 'Updates in tasks and shared briefs reflect automatically inside connected team channels.',
  },
] as const;

export const connectedContextChain: readonly ConnectedContextLink[] = [
  {
    step: '01',
    category: 'People',
    entity: 'Elena Vance & Sora Takahashi',
    detail: 'Assigned owners collaborating across design and build reviews.',
  },
  {
    step: '02',
    category: 'Workspaces',
    entity: 'Northstar Studio',
    detail: 'Shared organizational canvas unifying departments and assets.',
  },
  {
    step: '03',
    category: 'Teams',
    entity: 'Product Design',
    detail: 'Department home coordinating active specifications and critiques.',
  },
  {
    step: '04',
    category: 'Projects',
    entity: 'Website Redesign',
    detail: 'Structured milestone workspace with tasks, status, and briefs.',
  },
  {
    step: '05',
    category: 'Discussions',
    entity: '#website-redesign',
    detail: 'Ongoing thread keeping decisions and feedback permanently attached.',
  },
];

export const collaborationActivityFeed: readonly CollaborationActivityItem[] = [
  {
    id: 'act-1',
    person: 'Elena Vance',
    initials: 'EV',
    role: 'Design Lead',
    team: 'Product Design',
    project: 'Website Redesign',
    discussion: '#website-redesign',
    summary:
      'Moved "Complete responsive layouts" into active review and linked updated breakpoint guidance.',
    resource: 'Responsive-Layout-Grid.pdf',
    time: '18m ago',
  },
  {
    id: 'act-2',
    person: 'Marcus Chen',
    initials: 'MC',
    role: 'Principal Engineer',
    team: 'Engineering',
    project: 'Workspace Navigation',
    discussion: '#eng-architecture',
    summary:
      'Confirmed keyboard tablist compliance and zero-overflow checks across mobile and laptop widths.',
    resource: 'Focus-Verification-Checklist.md',
    time: '42m ago',
  },
  {
    id: 'act-3',
    person: 'Nadia Patel',
    initials: 'NP',
    role: 'Editorial Lead',
    team: 'Marketing',
    project: 'Launch Editorial Brief',
    discussion: '#launch-editorial',
    summary:
      'Synced studio launch notes with Operations so onboarding documentation reflects the latest workspace structure.',
    resource: 'Messaging-Guide.md',
    time: '1h ago',
  },
];
