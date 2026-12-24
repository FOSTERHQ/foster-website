import { siteConfig } from '../../constants/siteConfig';

export interface PlatformAvailabilityItem {
  id: 'windows' | 'macos' | 'linux';
  name: string;
  badge: string;
  priorityLabel: string;
  summary: string;
  statusDetail: string;
  isPrimaryTarget: boolean;
}

export type DesktopAreaId =
  | 'direct'
  | 'workspaces'
  | 'groups'
  | 'meetings'
  | 'projects'
  | 'files';

export interface DesktopPreviewArea {
  id: DesktopAreaId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  sampleItems: readonly { label: string; meta: string; tag: string }[];
  exploreHash: string;
}

export interface DesktopBenefitItem {
  index: string;
  title: string;
  description: string;
}

export interface OnboardingStepItem {
  step: string;
  title: string;
  detail: string;
}

export interface DownloadFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const downloadHeroData = {
  eyebrow: 'Download · Planned Desktop Client',
  title: 'Your workspace. One connected experience.',
  description:
    'Bring conversations, teams and everyday work into a more connected environment with FOSTER.',
  statusNotice:
    'Windows — Coming soon. Public installers are not yet available while desktop builds remain in active development.',
} as const;

export const platformAvailabilityList: readonly PlatformAvailabilityItem[] = [
  {
    id: 'windows',
    name: 'Windows',
    badge: 'Windows — Coming soon',
    priorityLabel: 'First planned desktop platform',
    summary:
      'FOSTER Desktop is being designed and prioritized first for Windows environments.',
    statusDetail:
      'Installer builds are not yet ready for public distribution. An active download will be published here once verified and released.',
    isPrimaryTarget: true,
  },
  {
    id: 'macos',
    name: 'macOS',
    badge: 'Future possibility',
    priorityLabel: 'Exploratory roadmap direction',
    summary:
      'Potential future macOS desktop support is being kept in mind alongside the overall architecture.',
    statusDetail:
      'Availability and release commitments for macOS have not been finalized yet.',
    isPrimaryTarget: false,
  },
  {
    id: 'linux',
    name: 'Linux',
    badge: 'Future possibility',
    priorityLabel: 'Exploratory roadmap direction',
    summary:
      'Potential future Linux packaging may be considered as desktop engineering progresses beyond initial milestones.',
    statusDetail:
      'Distribution formats and availability timing for Linux have not been committed.',
    isPrimaryTarget: false,
  },
];

export const desktopPreviewAreas: readonly DesktopPreviewArea[] = [
  {
    id: 'direct',
    label: 'Direct conversations',
    eyebrow: 'Conceptual View · Messaging',
    title: 'Direct threads without inbox noise',
    description:
      'Keep 1:1 conversations organized alongside screened message requests so outreach stays clear and intentional.',
    sampleItems: [
      {
        label: 'Elena Vance · Direct',
        meta: 'Design architecture discussion',
        tag: 'Conceptual item',
      },
      {
        label: 'Screened Message Request',
        meta: 'Sender affiliation reviewed prior to reply',
        tag: 'Conceptual item',
      },
    ],
    exploreHash: `${siteConfig.routes.home}#communication`,
  },
  {
    id: 'workspaces',
    label: 'Team workspaces',
    eyebrow: 'Conceptual View · Organization',
    title: 'Dedicated structure per department and studio',
    description:
      'Group departments, channels, members, and active initiatives coherently under one desktop sidebar.',
    sampleItems: [
      {
        label: 'Northstar Studio',
        meta: 'Organization workspace · Product Design & Engineering',
        tag: 'Illustrative layout',
      },
      {
        label: 'Product Design Team',
        meta: 'Channels, shared briefs & member visibility',
        tag: 'Illustrative layout',
      },
    ],
    exploreHash: `${siteConfig.routes.home}#collaboration`,
  },
  {
    id: 'groups',
    label: 'Group communication',
    eyebrow: 'Conceptual View · Channels',
    title: 'Focused group topics connected to active work',
    description:
      'Bring teammates together in topic channels where decisions naturally stay tied to related projects and resources.',
    sampleItems: [
      {
        label: '# website-redesign',
        meta: 'Project channel · Cross-team updates',
        tag: 'Conceptual item',
      },
      {
        label: '# eng-architecture',
        meta: 'Technical alignment thread',
        tag: 'Conceptual item',
      },
    ],
    exploreHash: `${siteConfig.routes.home}#communication`,
  },
  {
    id: 'meetings',
    label: 'Voice and video meetings',
    eyebrow: 'Conceptual View · Live Sessions',
    title: 'Real-time audio and video in workspace context',
    description:
      'Transition calmly from written channel questions into live voice rooms or focused video sessions with shared agendas.',
    sampleItems: [
      {
        label: 'Design Review Video Session',
        meta: 'Planned agenda & follow-up continuity',
        tag: 'Planned workflow',
      },
      {
        label: 'Quick Audio Sync',
        meta: 'Focused team voice check-in',
        tag: 'Planned workflow',
      },
    ],
    exploreHash: `${siteConfig.routes.home}#meetings`,
  },
  {
    id: 'projects',
    label: 'Projects and tasks',
    eyebrow: 'Conceptual View · Execution',
    title: 'Clear ownership from discussion to completion',
    description:
      'Track upcoming deadlines, assigned responsibilities, and project milestones without managing separate software tools.',
    sampleItems: [
      {
        label: 'Finalize homepage design',
        meta: 'In Progress · Assigned within Website Redesign',
        tag: 'Sample task',
      },
      {
        label: 'Prepare development handoff',
        meta: 'To Do · Linked specifications ready',
        tag: 'Sample task',
      },
    ],
    exploreHash: `${siteConfig.routes.home}#productivity`,
  },
  {
    id: 'files',
    label: 'File sharing',
    eyebrow: 'Conceptual View · Organized Resources',
    title: 'Shared documents grouped cleanly by project',
    description:
      'Keep guidelines, specs, designs, and team briefs accessible right inside the workspace folders where people need them.',
    sampleItems: [
      {
        label: 'Brand-Guidelines.pdf',
        meta: 'Brand Assets folder · Referenced by design',
        tag: 'Conceptual file',
      },
      {
        label: 'Homepage-Design.fig',
        meta: 'Design Resources folder · Project context',
        tag: 'Conceptual file',
      },
    ],
    exploreHash: `${siteConfig.routes.home}#productivity`,
  },
];

export const desktopBenefits: readonly DesktopBenefitItem[] = [
  {
    index: '01',
    title: 'A focused workspace',
    description:
      'Run FOSTER in its own dedicated window instead of competing with dozens of unrelated browser tabs.',
  },
  {
    index: '02',
    title: 'Convenient access to conversations',
    description:
      'Switch directly into active team channels, screened requests, and live calls from your desktop environment.',
  },
  {
    index: '03',
    title: 'Organised team communication',
    description:
      'Maintain consistent navigation across studios, departments, and group discussions throughout the workday.',
  },
  {
    index: '04',
    title: 'A consistent working environment',
    description:
      'Experience predictable typography, clear monochrome hierarchy, and unified layout structure everywhere you work.',
  },
  {
    index: '05',
    title: 'A foundation for connected productivity',
    description:
      'Keep discussions, projects, tasks, shared documents, and calm updates anchored in one cohesive application.',
  },
];

export const intendedOnboardingSteps: readonly OnboardingStepItem[] = [
  {
    step: '01',
    title: 'Download the installer when available',
    detail:
      'Once FOSTER Desktop builds are published for release, download the verified installer package directly from this page.',
  },
  {
    step: '02',
    title: 'Install FOSTER on a supported device',
    detail:
      'Complete standard desktop setup on a supported operating system—starting with Windows as our first planned platform.',
  },
  {
    step: '03',
    title: 'Open the application',
    detail:
      'Launch the FOSTER desktop workspace on your workstation for a dedicated collaboration environment.',
  },
  {
    step: '04',
    title: 'Sign in or create an account when registration becomes available',
    detail:
      'Access personal workspaces or join your organization directory once account registration opens.',
  },
  {
    step: '05',
    title: 'Start connecting and working with your team',
    detail:
      'Collaborate across conversations, meetings, tasks, and organized documents inside one unified space.',
  },
];

export const downloadFaqs: readonly DownloadFaqItem[] = [
  {
    id: 'when-available',
    question: 'When will FOSTER be available?',
    answer:
      'Details will be announced when available. FOSTER Desktop is currently in development, with Windows prioritized as our first planned desktop release.',
  },
  {
    id: 'which-platforms',
    question: 'Which platforms will be supported?',
    answer:
      'Windows is the first planned desktop platform for FOSTER. macOS and Linux are noted only as possible future directions on the roadmap and are not yet officially committed.',
  },
  {
    id: 'is-free',
    question: 'Is FOSTER free?',
    answer:
      'Pricing details, plans, and availability tiers have not been finalized or announced yet. Details will be announced when available.',
  },
  {
    id: 'for-organisation',
    question: 'Can I use FOSTER for my organisation?',
    answer:
      'FOSTER is being designed to serve individuals, startups, growing businesses, and organizations through structured workspaces and channels. Teams wishing to discuss planned direction can connect with us via the Contact page.',
  },
  {
    id: 'get-updates',
    question: 'Where can I get updates?',
    answer:
      'Verified release updates and availability notices will be shared directly on the FOSTER website when ready. You can also reach out with inquiries through our Contact page.',
  },
];

export const downloadClosingCta = {
  eyebrow: 'Looking Ahead',
  title: 'A better way to work is taking shape.',
  description:
    'Explore the capabilities planned for FOSTER Desktop or connect with our team while application builds remain in development.',
} as const;
