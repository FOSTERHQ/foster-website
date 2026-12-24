import { siteConfig } from '../../constants/siteConfig';

export type ProductsCapabilityId =
  | 'communication'
  | 'collaboration'
  | 'meetings'
  | 'productivity'
  | 'security';

export interface ProductsCapabilityItem {
  id: ProductsCapabilityId;
  index: string;
  name: string;
  summary: string;
  ecosystemRole: string;
  keyElements: readonly string[];
  homeHash: string;
  homeLinkLabel: string;
  surfaceTone: 'light' | 'subtle' | 'dark' | 'obsidian' | 'framed';
  previewLabel: string;
  previewRows: readonly { label: string; tag: string }[];
}

export type ConnectedNodeId =
  | 'conversations'
  | 'teams-workspaces'
  | 'meetings'
  | 'projects-tasks'
  | 'files-workflows';

export interface ConnectedNodeItem {
  id: ConnectedNodeId;
  step: string;
  label: string;
  shortDesc: string;
  receivesFrom: string;
  happensHere: string;
  connectsTo: string;
  homeHash: string;
}

export interface AudienceProfile {
  id: string;
  index: string;
  audience: string;
  headline: string;
  description: string;
  primaryNeed: string;
}

export const productsHeroData = {
  eyebrow: 'Products',
  title: 'Everything your team needs to work better.',
  description:
    'One connected ecosystem designed to bring communication, collaboration and productivity into a more organised working experience.',
  architectureNote:
    'Planned desktop architecture uniting five core capabilities without splitting conversations, teams, and daily execution across disconnected tools.',
} as const;

export const productsCapabilities: readonly ProductsCapabilityItem[] = [
  {
    id: 'communication',
    index: '01',
    name: 'Communication',
    summary:
      'Direct messaging, message requests and organised conversations.',
    ecosystemRole:
      'Serves as the structured entry point where individuals exchange updates, screen outreach cleanly, and keep ongoing channel threads organized by topic.',
    keyElements: [
      'Direct messaging & focused 1:1 threads',
      'Intentional message request screening',
      'Structured group & department channels',
    ],
    homeHash: `${siteConfig.routes.home}#communication`,
    homeLinkLabel: 'View Communication preview',
    surfaceTone: 'light',
    previewLabel: 'Conceptual channel structure',
    previewRows: [
      { label: '# product-core', tag: 'Channel' },
      { label: 'Elena Vance · Direct', tag: '1:1 Thread' },
      { label: 'External collaborator', tag: 'Message request' },
    ],
  },
  {
    id: 'collaboration',
    index: '02',
    name: 'Collaboration',
    summary:
      'Workspaces, teams, groups, channels and shared teamwork.',
    ecosystemRole:
      'Connects people around shared departments and multi-team initiatives so ongoing decisions stay grounded inside persistent workspaces.',
    keyElements: [
      'Department & team organization hubs',
      'Cross-functional group collaboration spaces',
      'Linked project & channel context',
    ],
    homeHash: `${siteConfig.routes.home}#collaboration`,
    homeLinkLabel: 'View Collaboration preview',
    surfaceTone: 'subtle',
    previewLabel: 'Conceptual workspace structure',
    previewRows: [
      { label: 'Northstar Studio', tag: 'Workspace' },
      { label: 'Product Design & Engineering', tag: 'Teams' },
      { label: 'Website Redesign', tag: 'Shared Space' },
    ],
  },
  {
    id: 'meetings',
    index: '03',
    name: 'Meetings',
    summary: 'Voice and video meetings designed for connected teams.',
    ecosystemRole:
      'Bridges asynchronous discussions and real-time voice or video sessions directly inside the workspace where team decisions take place.',
    keyElements: [
      'Purposeful audio calls and rooms',
      'Focused multi-participant video sessions',
      'Pre- and post-session agenda alignment',
    ],
    homeHash: `${siteConfig.routes.home}#meetings`,
    homeLinkLabel: 'View Meetings preview',
    surfaceTone: 'dark',
    previewLabel: 'Conceptual session structure',
    previewRows: [
      { label: 'Product Alignment Call', tag: 'Video Session' },
      { label: 'Quick Audio Sync', tag: 'Voice Channel' },
      { label: 'Follow-Up Notes', tag: 'Linked Context' },
    ],
  },
  {
    id: 'productivity',
    index: '04',
    name: 'Productivity',
    summary: 'Tasks, projects, file sharing and organised workflows.',
    ecosystemRole:
      'Turns conversations and meeting outcomes into clear ownership, milestone visibility, organized folders, and focused notifications.',
    keyElements: [
      'Status-driven tasks & due dates',
      'Project progress & shared folders',
      'Quiet, context-rich studio notifications',
    ],
    homeHash: `${siteConfig.routes.home}#productivity`,
    homeLinkLabel: 'View Productivity preview',
    surfaceTone: 'obsidian',
    previewLabel: 'Conceptual execution flow',
    previewRows: [
      { label: 'Finalize homepage design', tag: 'In Progress' },
      { label: 'Homepage-Design.fig', tag: 'Design Resources' },
      { label: 'Website Redesign · 68% sample', tag: 'Milestone' },
    ],
  },
  {
    id: 'security',
    index: '05',
    name: 'Security',
    summary:
      'Access control, permissions and protection designed for organisational use.',
    ecosystemRole:
      'Establishes transparent user privacy preferences, clear separation between organization-wide and team-level access, and planned session awareness.',
    keyElements: [
      'Individual privacy & screening defaults',
      'Illustrative Owner, Admin, Manager & Member roles',
      'Planned account session & device clarity',
    ],
    homeHash: `${siteConfig.routes.home}#security`,
    homeLinkLabel: 'View Security & Trust preview',
    surfaceTone: 'framed',
    previewLabel: 'Conceptual access architecture',
    previewRows: [
      { label: 'Organization Stewardship', tag: 'Org Scope' },
      { label: 'Department & Project Access', tag: 'Team Scope' },
      { label: 'Message & Profile Defaults', tag: 'User Control' },
    ],
  },
];

export const connectedEcosystemNodes: readonly ConnectedNodeItem[] = [
  {
    id: 'conversations',
    step: '01',
    label: 'Conversations',
    shortDesc: 'Direct threads, requests & team channels',
    receivesFrom: 'Daily team questions, partner outreach & quick updates',
    happensHere:
      'Ideas start cleanly inside organized topic channels or screened direct messages without buried context.',
    connectsTo: 'Teams and workspaces · Escalate decisions cleanly into structured spaces',
    homeHash: `${siteConfig.routes.home}#communication`,
  },
  {
    id: 'teams-workspaces',
    step: '02',
    label: 'Teams and workspaces',
    shortDesc: 'Departments, groups & shared boundaries',
    receivesFrom: 'Conversations · Shared channel topics & contributors',
    happensHere:
      'Teams organize around clear departments, membership scopes, and shared workspace navigation.',
    connectsTo: 'Meetings · Launch live alignment directly among workspace participants',
    homeHash: `${siteConfig.routes.home}#collaboration`,
  },
  {
    id: 'meetings',
    step: '03',
    label: 'Meetings',
    shortDesc: 'Live voice and video discussions',
    receivesFrom: 'Teams and workspaces · Complex topics needing real-time clarity',
    happensHere:
      'Voice and video sessions connect team members face-to-face with shared agendas and structured takeaways.',
    connectsTo: 'Projects and tasks · Convert discussed decisions into assigned next steps',
    homeHash: `${siteConfig.routes.home}#meetings`,
  },
  {
    id: 'projects-tasks',
    step: '04',
    label: 'Projects and tasks',
    shortDesc: 'Milestones, owners & status tracking',
    receivesFrom: 'Meetings · Agreed priorities, deadlines & team owners',
    happensHere:
      'Deliverables receive clear assignees, task statuses, and milestone tracking visible to everyone involved.',
    connectsTo: 'Files and workflows · Keep documents & updates attached to deliverables',
    homeHash: `${siteConfig.routes.home}#productivity`,
  },
  {
    id: 'files-workflows',
    step: '05',
    label: 'Files and workflows',
    shortDesc: 'Organized resources & focused notifications',
    receivesFrom: 'Projects and tasks · Active deliverables & review checkpoints',
    happensHere:
      'Documents sit in structured folders alongside tasks while quiet updates notify teammates of progress.',
    connectsTo: 'Conversations · Completed work feeds cleanly back into team channels',
    homeHash: `${siteConfig.routes.home}#productivity`,
  },
];

export const audienceProfiles: readonly AudienceProfile[] = [
  {
    id: 'individuals',
    index: '01',
    audience: 'Individuals',
    headline: 'Keep personal work structured.',
    description:
      'Manage tasks, keep project documents organized, and participate cleanly across shared spaces without noisy notification overload.',
    primaryNeed: 'Focus & clarity',
  },
  {
    id: 'small-teams',
    index: '02',
    audience: 'Small teams',
    headline: 'Coordinate without switching five apps.',
    description:
      'Give compact creative or technical groups one predictable place for daily discussions, calls, shared files, and task tracking.',
    primaryNeed: 'Shared momentum',
  },
  {
    id: 'startups',
    index: '03',
    audience: 'Startups',
    headline: 'Build structure as teams form.',
    description:
      'Establish clean channels, project visibility, and role boundaries early so fast-moving teams stay aligned without bureaucratic overhead.',
    primaryNeed: 'Lightweight alignment',
  },
  {
    id: 'growing-businesses',
    index: '04',
    audience: 'Growing businesses',
    headline: 'Bridge expanding departments.',
    description:
      'Connect product, engineering, marketing, and operations inside one cohesive workspace as headcount and concurrent initiatives grow.',
    primaryNeed: 'Cross-team continuity',
  },
  {
    id: 'larger-organisations',
    index: '05',
    audience: 'Larger organisations',
    headline: 'Scale stewardship with autonomy.',
    description:
      'Designate clear organization-wide administrative boundaries while preserving agile team-level channels, projects, and privacy preferences.',
    primaryNeed: 'Structured governance',
  },
];

export const productsClosingCta = {
  eyebrow: 'Get Started',
  title: 'Bring your work together with FOSTER.',
  description:
    'Review our platform roadmap, explore individual ecosystem showcases, or connect with the FOSTER team as desktop development continues.',
  availabilityNote:
    'FOSTER Desktop is currently in development; public installers are not yet available for general download.',
} as const;
