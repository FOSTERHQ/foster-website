export interface PrivacyPreferenceItem {
  id:
    | 'profile-visibility'
    | 'message-requests'
    | 'notification-previews'
    | 'presence-separation';
  category:
    | 'Profile visibility'
    | 'Message preferences'
    | 'Notification preferences'
    | 'Account privacy options';
  title: string;
  description: string;
  enabledLabel: string;
  disabledLabel: string;
  defaultEnabled: boolean;
}

export type AccountSecurityTabId =
  | 'overview'
  | 'sessions'
  | 'devices'
  | 'activity'
  | 'verification';

export interface AccountSecurityTab {
  id: AccountSecurityTabId;
  label: string;
  eyebrow: string;
  title: string;
  statusTag: string;
  description: string;
  entries: readonly {
    title: string;
    detail: string;
    meta: string;
    stateLabel: string;
  }[];
  footnote: string;
}

export type OrganizationRoleId = 'owner' | 'administrator' | 'manager' | 'member';

export interface OrganizationRoleDefinition {
  id: OrganizationRoleId;
  label: string;
  summary: string;
  orgWideScope: readonly string[];
  teamLevelScope: readonly string[];
}

export interface OrganizationMemberPreview {
  id: string;
  initials: string;
  name: string;
  title: string;
  department: string;
  roleId: OrganizationRoleId;
  workspaceAccess: string;
  teamAccess: readonly string[];
}

export type RequestActionState = 'pending' | 'accepted' | 'screened' | 'blocked';

export interface CommunicationTrustPillar {
  id: string;
  title: string;
  description: string;
  connectionNote: string;
}

export interface TrustPrincipleItem {
  index: string;
  title: string;
  description: string;
}

export const securityIntro = {
  eyebrow: '05 / Security & Trust',
  title: 'Built with trust at its core.',
  description:
    'Your conversations, teams, and work deserve thoughtful protection. FOSTER is being designed with privacy, security, and responsible access at the centre of its experience.',
  asideNote:
    'All controls below illustrate FOSTER’s planned product architecture using local interface previews. They do not represent operational live security infrastructure or modify real account settings.',
} as const;

export const privacyPreferencesData: readonly PrivacyPreferenceItem[] = [
  {
    id: 'profile-visibility',
    category: 'Profile visibility',
    title: 'Limit profile discovery to workspace directories',
    description:
      'Keep full profile details, roles, and project memberships visible only inside verified organizations you join.',
    enabledLabel: 'Workspace directories only',
    disabledLabel: 'Visible across shared threads',
    defaultEnabled: true,
  },
  {
    id: 'message-requests',
    category: 'Message preferences',
    title: 'Require approval for first-time message requests',
    description:
      'Route direct outreach from unfamiliar contacts through a screened request step before entering your primary conversation list.',
    enabledLabel: 'Screened before inbox entry',
    disabledLabel: 'Deliver directly to requests folder',
    defaultEnabled: true,
  },
  {
    id: 'notification-previews',
    category: 'Notification preferences',
    title: 'Hide message text in desktop alert banners',
    description:
      'Display sender and channel context while keeping message excerpts hidden until FOSTER Desktop is opened.',
    enabledLabel: 'Sender & channel only',
    disabledLabel: 'Include message snippet',
    defaultEnabled: true,
  },
  {
    id: 'presence-separation',
    category: 'Account privacy options',
    title: 'Separate workspace availability across organizations',
    description:
      'Control working status and online visibility independently between client studios and internal workspaces.',
    enabledLabel: 'Scoped per workspace',
    disabledLabel: 'Shared across joined studios',
    defaultEnabled: false,
  },
];

export const accountSecurityTabs: readonly AccountSecurityTab[] = [
  {
    id: 'overview',
    label: 'Account Security Overview',
    eyebrow: 'Planned Architecture · Overview',
    title: 'Clear visibility across access & sign-ins',
    statusTag: 'Conceptual preview',
    description:
      'Planned account views aim to give every member straightforward awareness of where their FOSTER session is signed in and which sign-in protections are configured.',
    entries: [
      {
        title: 'Credential & Password Management',
        detail:
          'Structured controls planned for updating credentials and reviewing account recovery methods cleanly.',
        meta: 'Planned account surface · No live credentials shown',
        stateLabel: 'Planned capability',
      },
      {
        title: 'Multi-Factor Authentication Settings',
        detail:
          'Intended support for secondary verification checks alongside primary workspace sign-ins.',
        meta: 'Conceptual enrollment flow',
        stateLabel: 'Planned capability',
      },
      {
        title: 'Desktop Session Visibility',
        detail:
          'Designed to summarize active desktop environments without exposing sensitive session identifiers.',
        meta: 'Northstar Studio example member view',
        stateLabel: 'Illustrative preview',
      },
    ],
    footnote:
      'Illustrative account overview — authentication services are under product development and not operational on this site.',
  },
  {
    id: 'sessions',
    label: 'Active Sessions',
    eyebrow: 'Planned Architecture · Sessions',
    title: 'Review active workspace sessions at a glance',
    statusTag: 'Illustrative data',
    description:
      'Members should always be able to confirm which environments currently hold an active FOSTER Desktop session and end unfamiliar sessions clearly.',
    entries: [
      {
        title: 'Primary Workstation · FOSTER Desktop',
        detail:
          'Current illustrative workspace session for Northstar Studio.',
        meta: 'Desktop client · Signed in today',
        stateLabel: 'Current example',
      },
      {
        title: 'Studio Design Laptop · FOSTER Desktop',
        detail:
          'Secondary illustrative desktop environment used during design reviews.',
        meta: 'Desktop client · Active yesterday',
        stateLabel: 'Illustrative session',
      },
    ],
    footnote:
      'Sample session records shown for architectural illustration only.',
  },
  {
    id: 'devices',
    label: 'Device Management',
    eyebrow: 'Planned Architecture · Devices',
    title: 'Understand which devices access your workspace',
    statusTag: 'Conceptual preview',
    description:
      'Planned device management is intended to help individuals identify paired desktop machines and revoke access when hardware changes.',
    entries: [
      {
        title: 'macOS Studio Workstation',
        detail:
          'Example desktop device associated with Elena Vance inside Northstar Studio.',
        meta: 'Planned device registry entry',
        stateLabel: 'Illustrative device',
      },
      {
        title: 'Windows Engineering Workstation',
        detail:
          'Example secondary device showing clear platform labeling for straightforward verification.',
        meta: 'Planned device registry entry',
        stateLabel: 'Illustrative device',
      },
    ],
    footnote:
      'No real hardware identifiers or live device authorizations are read or modified.',
  },
  {
    id: 'activity',
    label: 'Login Activity',
    eyebrow: 'Planned Architecture · Sign-In Log',
    title: 'Clear, human-readable sign-in history',
    statusTag: 'Illustrative log',
    description:
      'Planned activity timelines prioritize plain, understandable sign-in summaries over cryptic security jargon.',
    entries: [
      {
        title: 'Desktop sign-in check completed',
        detail:
          'Illustrative example of a verified workspace session opened from a known workstation.',
        meta: 'Today · Northstar Studio context',
        stateLabel: 'Illustrative event',
      },
      {
        title: 'Account preference review recorded',
        detail:
          'Illustrative event demonstrating transparent visibility when recovery options are updated.',
        meta: 'Earlier this week · Member activity log',
        stateLabel: 'Illustrative event',
      },
    ],
    footnote:
      'Illustrative timeline only — no live login tracking or security telemetry is collected here.',
  },
  {
    id: 'verification',
    label: 'Password & MFA Settings',
    eyebrow: 'Planned Architecture · Sign-In Safeguards',
    title: 'Layered account protection controls',
    statusTag: 'Planned capability',
    description:
      'Future FOSTER releases plan to include guided password management and optional multi-factor verification flows suited to both individual creators and company teams.',
    entries: [
      {
        title: 'Password Management Flow',
        detail:
          'Planned guided flow for setting strong credentials and rotating passphrases without storing visible secrets.',
        meta: 'Conceptual UI · No passwords handled on marketing site',
        stateLabel: 'Planned capability',
      },
      {
        title: 'Multi-Factor Verification Options',
        detail:
          'Planned secondary verification methods and backup recovery awareness during onboarding.',
        meta: 'Planned capability · Not yet operational',
        stateLabel: 'In product design',
      },
    ],
    footnote:
      'No credentials, tokens, or real recovery codes exist inside this marketing preview.',
  },
];

export const organizationRoles: readonly OrganizationRoleDefinition[] = [
  {
    id: 'owner',
    label: 'Owner',
    summary:
      'Stewards organization-wide workspace structure, lifecycle stewardship, and top-level administrative appointments.',
    orgWideScope: [
      'Organization workspace lifecycle and domain settings',
      'Assign or revise Administrator and Manager role appointments',
      'Organization-wide policy defaults for onboarding and channels',
    ],
    teamLevelScope: [
      'Can join any department or project workspace when needed',
      'Delegates everyday channel and file curation to team leads',
    ],
  },
  {
    id: 'administrator',
    label: 'Administrator',
    summary:
      'Manages organization member onboarding, team creation, and workspace-wide access guidelines across departments.',
    orgWideScope: [
      'Invite, onboard, or deactivate organization member access',
      'Establish and structure departments across the workspace',
      'Review workspace-wide access patterns and defaults',
    ],
    teamLevelScope: [
      'Assigns Managers for Product Design, Engineering, and Operations',
      'Avoids micromanaging daily team conversation threads',
    ],
  },
  {
    id: 'manager',
    label: 'Manager',
    summary:
      'Coordinates specific teams and active projects while respecting organization boundaries set by leadership.',
    orgWideScope: [
      'Participates in workspace directory and organization-wide channels',
      'Cannot alter organization ownership or workspace-wide rules',
    ],
    teamLevelScope: [
      'Organize team membership, department channels, and shared briefs',
      'Coordinate project tasks, milestones, and contributor access',
    ],
  },
  {
    id: 'member',
    label: 'Member',
    summary:
      'Focuses on everyday collaboration, direct communication, assigned project deliverables, and shared team resources.',
    orgWideScope: [
      'Personal privacy, message request, and notification controls',
      'Participate in open studio announcements across Northstar Studio',
    ],
    teamLevelScope: [
      'Collaborate in assigned department channels and project views',
      'Upload, organize, and discuss project files with teammates',
    ],
  },
];

export const organizationMembersPreview: readonly OrganizationMemberPreview[] = [
  {
    id: 'elena-vance',
    initials: 'EV',
    name: 'Elena Vance',
    title: 'Design Lead · Northstar Studio',
    department: 'Product Design',
    roleId: 'owner',
    workspaceAccess: 'Organization-wide & Product Design Owner',
    teamAccess: ['#design-systems', 'Website Redesign', 'Brand Assets'],
  },
  {
    id: 'marcus-chen',
    initials: 'MC',
    name: 'Marcus Chen',
    title: 'Principal Engineer',
    department: 'Core Engineering',
    roleId: 'administrator',
    workspaceAccess: 'Organization Member Directory & Team Setup',
    teamAccess: ['#eng-architecture', 'Mobile Application', 'Project Documents'],
  },
  {
    id: 'olivia-brooks',
    initials: 'OB',
    name: 'Olivia Brooks',
    title: 'Senior Product Designer',
    department: 'Product Design',
    roleId: 'manager',
    workspaceAccess: 'Team Coordination & Project Scope',
    teamAccess: ['#website-redesign', 'Design Resources', 'Website Redesign'],
  },
  {
    id: 'ethan-sato',
    initials: 'ES',
    name: 'Ethan Sato',
    title: 'Design Systems Architect',
    department: 'Product Design',
    roleId: 'member',
    workspaceAccess: 'Assigned Teams & Project Deliverables',
    teamAccess: ['#design-systems', 'Website Redesign', 'Project Documents'],
  },
];

export const communicationTrustPillars: readonly CommunicationTrustPillar[] = [
  {
    id: 'requests',
    title: 'Intentional message request handling',
    description:
      'Outreach from outside your immediate team lands in a clear screening flow—giving recipients context before accepting a thread.',
    connectionNote: 'Extends 01 / Communication · Message Requests',
  },
  {
    id: 'visibility',
    title: 'Clear sender visibility',
    description:
      'Display straightforward sender identity, organization affiliation, and shared project overlap so you always know who is reaching out.',
    connectionNote: 'Applies across direct messages and channels',
  },
  {
    id: 'moderation',
    title: 'Respectful blocking, reporting & mute options',
    description:
      'Keep user-initiated conversation controls accessible when needed, alongside quiet thread-level notification adjustments.',
    connectionNote: 'Controlled directly by each individual recipient',
  },
];

export const sampleIncomingRequest = {
  senderInitials: 'LM',
  senderName: 'Lucas Meyer',
  senderOrigin: 'External collaborator · Independent UI Reviewer',
  sharedContext: 'Referenced Website Redesign feedback thread',
  messagePreview:
    '"Hello Elena, could we share access to the public homepage layout notes ahead of Thursday’s typography review?"',
  timestamp: 'Today · Message request preview',
} as const;

export const trustPrinciplesList: readonly TrustPrincipleItem[] = [
  {
    index: '01',
    title: 'Privacy-conscious product design',
    description:
      'Design communication, presence, and directory visibility around user consent rather than exposing activity by default.',
  },
  {
    index: '02',
    title: 'Clear user controls',
    description:
      'Keep message request screening, notification detail levels, and session visibility legible and adjustable in everyday language.',
  },
  {
    index: '03',
    title: 'Responsible data handling',
    description:
      'Structure workspaces and shared resources thoughtfully so teams hold the context they need without unnecessary exposure.',
  },
  {
    index: '04',
    title: 'Transparent product communication',
    description:
      'Describe planned architecture, conceptual previews, and released capabilities honestly—without artificial seals or inflated promises.',
  },
  {
    index: '05',
    title: 'Thoughtful organizational access',
    description:
      'Separate organization-level workspace stewardship from everyday team collaboration across clearly defined member roles.',
  },
];
