import { siteConfig } from '../../constants/siteConfig';

export type AudienceScaleId =
  | 'individuals'
  | 'startups'
  | 'small-teams'
  | 'growing-businesses'
  | 'enterprises';

export interface HeroScaleProfile {
  id: AudienceScaleId;
  label: string;
  workspaceExample: string;
  activeContext: string;
  primaryModules: readonly string[];
  outcomeLine: string;
}

export interface AudienceOverviewCard {
  id: AudienceScaleId;
  index: string;
  title: string;
  tagline: string;
  description: string;
  useCase: string;
  sectionId: string;
  ctaLabel: string;
  visualTone: 'light' | 'obsidian' | 'framed' | 'subtle' | 'architectural';
}

export type IndividualInboxView = 'priority' | 'external' | 'collaborators';

export interface IndividualThreadPreview {
  view: IndividualInboxView;
  label: string;
  sender: string;
  contextTag: string;
  message: string;
  attachmentName: string;
  noteSummary: string;
}

export type StartupTabId = 'channels' | 'invitations' | 'files';

export interface BusinessDepartmentItem {
  id: string;
  name: string;
  workspace: string;
  lead: string;
  roleScope: string;
  activeFocus: string;
  sharedChannel: string;
}

export type EnterpriseDivisionId = 'global' | 'product' | 'operations';

export interface EnterpriseDivisionPreview {
  id: EnterpriseDivisionId;
  name: string;
  workspaceScope: string;
  departments: readonly string[];
  invitePolicy: string;
  roleSummary: string;
  channelStructure: string;
}

export type EcosystemAreaId =
  | 'communication'
  | 'collaboration'
  | 'meetings'
  | 'productivity'
  | 'organization';

export interface EcosystemAudienceMatrix {
  id: AudienceScaleId;
  label: string;
  summary: string;
  areaFocus: Record<EcosystemAreaId, string>;
}

/* ==========================================================================
   Section 1: Solutions Hero
   ========================================================================== */

export const solutionsHeroData = {
  eyebrow: 'Solutions',
  title: 'One connected workspace. Built for the way you work.',
  description:
    "Whether you're working independently, building a startup or managing an organization, FOSTER is designed to bring communication and collaboration into one connected experience.",
  primaryCta: {
    label: 'Explore Products',
    path: siteConfig.routes.products,
  },
  secondaryCta: {
    label: 'Discover Features',
    path: siteConfig.routes.features,
  },
} as const;

export const heroScaleProfiles: readonly HeroScaleProfile[] = [
  {
    id: 'individuals',
    label: 'Individuals',
    workspaceExample: 'Personal Workspace · Direct Hub',
    activeContext: 'Organized 1:1 threads & shared client briefs',
    primaryModules: ['Direct Messaging', 'Message Requests', 'File Threads'],
    outcomeLine: 'Zero scattered emails or lost thread attachments.',
  },
  {
    id: 'startups',
    label: 'Startups',
    workspaceExample: 'Founding Team · Early Build',
    activeContext: 'Product decisions, fast invites & milestone files',
    primaryModules: ['Team Spaces', 'Fast Invites', 'Project Threads'],
    outcomeLine: 'Lightweight shared structure without heavy admin overhead.',
  },
  {
    id: 'small-teams',
    label: 'Small Teams',
    workspaceExample: 'Studio Ops · 8–15 Members',
    activeContext: 'Group channels, quick voice syncs & tracked tasks',
    primaryModules: ['Group Chats', 'Tasks & Calls', 'Shared Resources'],
    outcomeLine: 'Conversations and day-to-day execution stay in lockstep.',
  },
  {
    id: 'growing-businesses',
    label: 'Growing Businesses',
    workspaceExample: 'Multi-Department Organization',
    activeContext: 'Product, Engineering & Operations aligned together',
    primaryModules: ['Departments', 'Member Roles', 'Cross-Team Spaces'],
    outcomeLine: 'Clear role boundaries as teams scale across departments.',
  },
  {
    id: 'enterprises',
    label: 'Enterprises',
    workspaceExample: 'Structured Organization Network',
    activeContext: 'Centralized divisions, invitations & access policies',
    primaryModules: ['Org Workspaces', 'Role Governance', 'Directory Scale'],
    outcomeLine: 'Cohesive communication architecture built for clarity.',
  },
];

/* ==========================================================================
   Section 2: Solutions Overview
   ========================================================================== */

export const solutionsOverviewData = {
  eyebrow: 'Who FOSTER Supports',
  title: 'Five working styles. One cohesive architecture.',
  description:
    'Select any working profile below to inspect how FOSTER adapts from focused solo work to structured multi-department organizations.',
  categories: [
    {
      id: 'individuals',
      index: '01',
      title: 'Individuals',
      tagline: 'Personal clarity without inbox noise.',
      description:
        'Keep direct conversations, external collaborators, and shared documents neatly organized in one space.',
      useCase: 'Use case: Solo consultants, specialists & independent contributors',
      sectionId: 'individuals',
      ctaLabel: 'See Individual workflow',
      visualTone: 'light',
    },
    {
      id: 'startups',
      index: '02',
      title: 'Startups',
      tagline: 'Shared momentum from day one.',
      description:
        'Centralize founding team channels, project decisions, fast onboarding invites, and key specs.',
      useCase: 'Use case: Early-stage builders launching products fast',
      sectionId: 'startups',
      ctaLabel: 'See Startup workflow',
      visualTone: 'obsidian',
    },
    {
      id: 'small-teams',
      index: '03',
      title: 'Small Teams',
      tagline: 'Aligned communication and delivery.',
      description:
        'Connect group conversations, team spaces, scheduled calls, tasks, and shared resources seamlessly.',
      useCase: 'Use case: Studios, product pods & focused teams',
      sectionId: 'small-teams',
      ctaLabel: 'See Small Team workflow',
      visualTone: 'framed',
    },
    {
      id: 'growing-businesses',
      index: '04',
      title: 'Growing Businesses',
      tagline: 'Coordination across departments.',
      description:
        'Organize expanding departments, member roles, workspace permissions, and cross-functional teamwork.',
      useCase: 'Use case: Scaling companies organizing multiple teams',
      sectionId: 'growing-businesses',
      ctaLabel: 'See Business workflow',
      visualTone: 'subtle',
    },
    {
      id: 'enterprises',
      index: '05',
      title: 'Enterprises',
      tagline: 'Structured organizational workspaces.',
      description:
        'Unite multi-team structures, invitations, clear permission tiers, and centralized organization spaces.',
      useCase: 'Use case: Large organizations aligning divisions cleanly',
      sectionId: 'enterprises',
      ctaLabel: 'See Enterprise workflow',
      visualTone: 'architectural',
    },
  ] as readonly AudienceOverviewCard[],
} as const;

/* ==========================================================================
   Section 3: For Individuals
   ========================================================================== */

export const individualSolutionsData = {
  eyebrow: '01 · For Individuals',
  title: 'Your conversations. Your work. One connected space.',
  description:
    'Designed for focused individual productivity—organizing 1:1 threads, screening new outreach cleanly, and keeping important discussions alongside every shared file.',
  capabilities: [
    'Manage direct 1:1 conversations without algorithmic feeds',
    'Communicate clearly with clients, partners, and teammates',
    'Organize key discussions by pinned priority and context',
    'Share files directly inside active message threads',
    'Step smoothly between personal threads and shared team workspaces',
  ],
  threads: [
    {
      view: 'priority',
      label: 'Priority Direct',
      sender: 'Hannah Cho · Product Partner',
      contextTag: 'Pinned 1:1 Discussion',
      message:
        'Sent over the finalized wireframe commentary—keeping every revision note attached here instead of split across email threads.',
      attachmentName: 'wireframe-review-round2.pdf',
      noteSummary: 'Discussion Note · Agreed to finalize typography scale before Thursday.',
    },
    {
      view: 'external',
      label: 'New Collaborator',
      sender: 'David Kim · Independent Advisor',
      contextTag: 'Screened Message Request',
      message:
        'Hi! Would love to coordinate our Q3 brand strategy feedback in one thread once you approve connection.',
      attachmentName: 'q3-advisory-agenda.md',
      noteSummary: 'Request Queue · Separated calmly from your primary inbox.',
    },
    {
      view: 'collaborators',
      label: 'Connected Team',
      sender: 'Northstar External Guests',
      contextTag: 'Scoped Channel Access',
      message:
        'Uploaded the latest responsive grid reference specs so engineering and design stay aligned.',
      attachmentName: 'responsive-grid-tokens.fig',
      noteSummary: 'Workspace Context · Participates only in explicitly shared spaces.',
    },
  ] as readonly IndividualThreadPreview[],
} as const;

/* ==========================================================================
   Section 4: For Startups
   ========================================================================== */

export const startupSolutionsData = {
  eyebrow: '02 · For Startups',
  title: 'Build together from day one.',
  description:
    'Fast-moving teams need clarity without complex tool sprawl. FOSTER aims to give startups one centralized home for conversations, workspaces, invites, and shared files.',
  pillars: [
    {
      title: 'Centralized team communication',
      detail: 'Replace scattered group chats with calm workspace channels.',
    },
    {
      title: 'Startup team workspaces',
      detail: 'Spin up focused spaces around product tracks and launch milestones.',
    },
    {
      title: 'Project discussions & shared files',
      detail: 'Keep specs, decks, and architecture decisions grouped with tasks.',
    },
    {
      title: 'Simple invitations & growth readiness',
      detail: 'Onboard early teammates quickly and scale cleanly as headcount grows.',
    },
  ],
  channelsPreview: [
    { channel: '# founding-core', scope: 'Strategy & roadmap alignment' },
    { channel: '# product-v1', scope: 'Desktop build iterations & QA feedback' },
    { channel: '# early-feedback', scope: 'Design notes & user session summaries' },
  ],
  invitationsPreview: [
    { name: 'Riya Sharma', role: 'Product Designer', status: 'Invited to #product-v1' },
    { name: 'Liam Brooks', role: 'Full-Stack Engineer', status: 'Workspace access ready' },
    { name: 'Noah Bennett', role: 'Operations Lead', status: 'Joined Founding Space' },
  ],
  filesPreview: [
    { file: 'Launch-Milestone-Plan.md', channel: '#founding-core' },
    { file: 'Desktop-Interface-Spec.fig', channel: '#product-v1' },
    { file: 'Pilot-Onboarding-Notes.pdf', channel: '#early-feedback' },
  ],
} as const;

/* ==========================================================================
   Section 5: For Small Teams
   ========================================================================== */

export const smallTeamSolutionsData = {
  eyebrow: '03 · For Small Teams',
  title: 'Keep your entire team moving together.',
  description:
    'When teams work closely every day, separating chat, meetings, files, and tasks slows everyone down. FOSTER aims to unite all of them in a single shared rhythm.',
  pillars: [
    'Clear day-to-day team communication',
    'Flexible group conversations across disciplines',
    'Shared team collaboration spaces',
    'Lightweight task and project organization',
    'Voice and video meetings inside workspace context',
    'Accessible shared resources & documents',
  ],
  boardModes: [
    {
      id: 'weekly',
      label: 'Connected Team Rhythm',
      chatTitle: '# studio-daily',
      chatSnippet: 'Reviewed sprint priorities and linked updated checklist below.',
      meetingTitle: 'Morning Design & Eng Sync · Planned Audio/Video',
      meetingDetail: '15-minute alignment attached directly to #studio-daily',
      tasks: [
        { name: 'Ship navigation polish', tag: 'In Progress' },
        { name: 'Confirm asset checklist', tag: 'In Review' },
      ],
      resource: 'Studio-Q2-Deliverables.pdf · Shared Folder',
    },
    {
      id: 'sprint',
      label: 'Shared Project Delivery',
      chatTitle: '# client-rollout',
      chatSnippet: 'Consolidated partner feedback into two clear milestone tasks.',
      meetingTitle: 'Deliverable Walkthrough · Planned Video Session',
      meetingDetail: 'Post-call action notes stored beside team workspace files',
      tasks: [
        { name: 'Verify onboarding copy', tag: 'Completed' },
        { name: 'Organize launch assets', tag: 'To Do' },
      ],
      resource: 'Client-Rollout-Guide.md · Shared Resources',
    },
  ] as const,
} as const;

/* ==========================================================================
   Section 6: For Growing Businesses
   ========================================================================== */

export const businessSolutionsData = {
  eyebrow: '04 · For Growing Businesses',
  title: 'Bring structure to growing teams.',
  description:
    'As teams multiply, ad-hoc tools break down. FOSTER is planned to provide multi-department workspaces, clear member management, role permissions, and cross-team coordination.',
  highlights: [
    'Multiple teams and structured departments',
    'Unified organization-wide workspaces',
    'Centralized member onboarding & management',
    'Purposeful roles and scoped permissions',
    'Organized department-specific communication',
    'Cross-team collaboration without duplicate silos',
  ],
  departments: [
    {
      id: 'all',
      label: 'All Departments',
    },
    {
      id: 'product',
      label: 'Product & Design',
    },
    {
      id: 'engineering',
      label: 'Engineering',
    },
    {
      id: 'operations',
      label: 'Operations',
    },
  ] as const,
  rows: [
    {
      id: 'dept-product',
      name: 'Product & Design',
      workspace: 'product',
      lead: 'Maya Lin · Team Lead',
      roleScope: 'Channel Moderation + Design Files',
      activeFocus: 'Desktop navigation patterns & usability briefs',
      sharedChannel: '# product-systems',
    },
    {
      id: 'dept-eng',
      name: 'Platform Engineering',
      workspace: 'engineering',
      lead: 'Jordan Patel · Engineering Lead',
      roleScope: 'Workspace Build + Release Tasks',
      activeFocus: 'Core desktop client modules & performance',
      sharedChannel: '# eng-architecture',
    },
    {
      id: 'dept-ops',
      name: 'Business Operations',
      workspace: 'operations',
      lead: 'Samir Rao · Operations Lead',
      roleScope: 'Member Invitations + Org Planning',
      activeFocus: 'Cross-department workflow alignment & schedules',
      sharedChannel: '# org-operations',
    },
    {
      id: 'dept-cross',
      name: 'Cross-Team Launch Program',
      workspace: 'all',
      lead: 'Product + Eng + Ops',
      roleScope: 'Shared Read/Write Initiative Space',
      activeFocus: 'Unified launch coordination across all teams',
      sharedChannel: '# cross-team-launch',
    },
  ] as readonly BusinessDepartmentItem[],
} as const;

/* ==========================================================================
   Section 7: For Enterprises
   ========================================================================== */

export const enterpriseSolutionsData = {
  eyebrow: '05 · For Enterprises',
  title: 'Designed for structured organizational collaboration.',
  description:
    'Built around clear organizational hierarchy—supporting multi-team workspaces, explicit role assignments, controlled member invitations, and calm company-wide communication.',
  capabilities: [
    {
      title: 'Organization-level workspaces',
      detail: 'Bring separate departments under one intentional organizational umbrella.',
    },
    {
      title: 'Department and team structures',
      detail: 'Reflect real reporting groups and multi-division programs cleanly.',
    },
    {
      title: 'Controlled member invitations',
      detail: 'Structured onboarding lifecycle for internal staff and scoped guests.',
    },
    {
      title: 'Clear roles and permissions',
      detail: 'Separate organization owners, admins, team leads, and everyday members.',
    },
    {
      title: 'Centralized collaboration',
      detail: 'Keep shared documentation, discussions, and milestones discoverable.',
    },
    {
      title: 'Organized communication environments',
      detail: 'Reduce noise between announcements, division channels, and private threads.',
    },
  ],
  divisions: [
    {
      id: 'global',
      name: 'Central Organization Hub',
      workspaceScope: 'Organization-wide coordination & policy announcements',
      departments: ['Executive Planning', 'IT Governance Drafts', 'Division Leads'],
      invitePolicy: 'Invitation & role assignment restricted to Owner / Admin scope',
      roleSummary: 'Owner · Admin · Division Lead · Member presets',
      channelStructure: 'Public Org Announcements + Scoped Division Spaces',
    },
    {
      id: 'product',
      name: 'Product & R&D Division',
      workspaceScope: 'Multi-team software engineering & design collaboration',
      departments: ['Core Platform', 'Desktop Experience', 'Research Systems'],
      invitePolicy: 'Division Leads propose member additions into scoped workspaces',
      roleSummary: 'Team Lead moderation with structured channel defaults',
      channelStructure: 'Linked Spec Channels + Shared Release Trackers',
    },
    {
      id: 'operations',
      name: 'Operations & Partner Network',
      workspaceScope: 'Structured external collaboration without broad org visibility',
      departments: ['Partner Relations', 'Regional Teams', 'Delivery Coordination'],
      invitePolicy: 'Guest collaborators isolated strictly to designated shared spaces',
      roleSummary: 'Scoped Guest access · Screened direct outreach enabled',
      channelStructure: 'Compartmentalized External Rooms + Audit Visibility',
    },
  ] as readonly EnterpriseDivisionPreview[],
  honestyNote:
    'Conceptual enterprise workspace model illustrating intended structural organization. Security certifications or compliance standards are not claimed or implied until verified.',
} as const;

/* ==========================================================================
   Section 8: One Platform for Every Team
   ========================================================================== */

export const solutionsEcosystemData = {
  eyebrow: 'Unified Ecosystem',
  title: 'Different teams. One connected ecosystem.',
  description:
    'Inspect how Communication, Collaboration, Meetings, Productivity, and Organization Management combine cleanly for each team size.',
  areas: [
    { id: 'communication', label: 'Communication' },
    { id: 'collaboration', label: 'Collaboration' },
    { id: 'meetings', label: 'Meetings' },
    { id: 'productivity', label: 'Productivity' },
    { id: 'organization', label: 'Organization Management' },
  ] as ReadonlyArray<{ id: EcosystemAreaId; label: string }>,
  matrices: [
    {
      id: 'individuals',
      label: 'Individuals',
      summary: 'Calm personal focus with direct threads, request screening, and organized files.',
      areaFocus: {
        communication: 'Direct 1:1 messaging & screened outreach requests',
        collaboration: 'Seamless participation in shared collaborator spaces',
        meetings: 'Quick scheduled voice or video calls with clients/peers',
        productivity: 'Thread-linked deliverables & personal reference files',
        organization: 'Clear personal privacy & notification boundaries',
      },
    },
    {
      id: 'startups',
      label: 'Startups',
      summary: 'Fast, low-friction setup connecting founders, builders, and early files.',
      areaFocus: {
        communication: 'Focused topic channels replacing scattered group chats',
        collaboration: 'Unified founding workspace uniting builders & designers',
        meetings: 'Spontaneous audio syncs & weekly product reviews',
        productivity: 'Milestone tasks & shared launch folders side-by-side',
        organization: 'Simple invite onboarding with clean role clarity',
      },
    },
    {
      id: 'small-teams',
      label: 'Small Teams',
      summary: 'Unified weekly rhythm where conversation, calls, and tasks stay attached.',
      areaFocus: {
        communication: 'Active team channels & focused multi-person threads',
        collaboration: 'Department rooms keeping context visible to everyone',
        meetings: 'Team video discussions tied directly to project spaces',
        productivity: 'Shared Kanban status & indexed resource folders',
        organization: 'Consistent workspace defaults with minimal maintenance',
      },
    },
    {
      id: 'growing-businesses',
      label: 'Growing Businesses',
      summary: 'Predictable cross-department structure that scales cleanly without silos.',
      areaFocus: {
        communication: 'Clean separation across company, department & group threads',
        collaboration: 'Cross-functional initiative hubs connecting multiple teams',
        meetings: 'Structured alignment sessions with shared agendas & notes',
        productivity: 'Visible milestone tracking across parallel team initiatives',
        organization: 'Department leads, scoped permissions & member management',
      },
    },
    {
      id: 'enterprises',
      label: 'Enterprises',
      summary: 'Centralized organizational architecture built around explicit boundaries.',
      areaFocus: {
        communication: 'Organized announcement channels & division-level messaging',
        collaboration: 'Structured multi-team workspaces across large divisions',
        meetings: 'Coordinated department sessions attached to workspace context',
        productivity: 'Organized cross-division project spaces & shared resources',
        organization: 'Organization-level roles, invitations & access governance',
      },
    },
  ] as readonly EcosystemAudienceMatrix[],
} as const;

/* ==========================================================================
   Section 9: Final CTA
   ========================================================================== */

export const solutionsCtaData = {
  eyebrow: 'Take the Next Step',
  title: 'Find a better way to work together.',
  description:
    'Explore how FOSTER is designed to bring people, teams and work into one connected experience.',
  primaryCta: {
    label: 'Explore Products',
    path: siteConfig.routes.products,
  },
  secondaryCta: {
    label: 'Explore Features',
    path: siteConfig.routes.features,
  },
  availabilityNote:
    'FOSTER Desktop is currently in development. Explore the architecture across Products & Features.',
} as const;
