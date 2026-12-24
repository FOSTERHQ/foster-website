import { siteConfig } from '../../constants/siteConfig';

export interface MissionPillar {
  index: string;
  title: string;
  statement: string;
  detail: string;
}

export interface BrandPrinciple {
  index: string;
  title: string;
  description: string;
}

export interface EcosystemContribution {
  id: 'communication' | 'collaboration' | 'meetings' | 'productivity' | 'security';
  index: string;
  name: string;
  contribution: string;
  homeHash: string;
}

export const aboutHeroData = {
  eyebrow: 'About FOSTER',
  title: 'Work is better when everything connects.',
  description:
    'FOSTER is being shaped around a simple idea: people should be able to communicate, collaborate and move work forward without unnecessary fragmentation.',
  brandCardNote:
    'Conceptual communication and enterprise collaboration ecosystem currently under active product design and engineering.',
} as const;

export const aboutStoryData = {
  eyebrow: 'Our Story',
  title: 'Designed against everyday tool fragmentation.',
  leadParagraph:
    'Modern teams rely on multiple disconnected tools to communicate, coordinate and manage everyday work. FOSTER aims to bring these experiences into one connected environment.',
  supportingParagraph:
    'When conversations happen in one app, video discussions in another, shared files in separate drives, and task updates in isolated trackers, teams spend valuable focus stitching together missing context. FOSTER explores a calmer alternative: shaping one cohesive desktop workspace where communication and structured work belong together from the start.',
  contrasts: [
    {
      label: 'The everyday problem',
      text: 'Important context gets scattered across separate chat histories, meeting links, folders, and task boards.',
    },
    {
      label: 'The FOSTER approach',
      text: 'Keep conversations, teams, meetings, deliverables, and safeguards connected inside one unified architecture.',
    },
  ],
} as const;

export const aboutMissionData = {
  eyebrow: 'Our Mission',
  title: 'Make working together feel simpler.',
  description:
    'Every decision behind FOSTER’s interface design centers on three foundational commitments.',
  pillars: [
    {
      index: '01',
      title: 'Connection',
      statement:
        'Make communication between people and teams more natural.',
      detail:
        'Structure direct exchanges, screened outreach, group threads, and real-time voice or video without pulling attention apart.',
    },
    {
      index: '02',
      title: 'Clarity',
      statement:
        'Help people organise conversations, responsibilities and work.',
      detail:
        'Surface clear ownership, shared workspaces, organized folders, and focused updates so teammates always know what matters next.',
    },
    {
      index: '03',
      title: 'Progress',
      statement:
        'Create an environment where teams can move forward together.',
      detail:
        'Bridge daily discussions directly into tracked milestones and steady follow-through across teams of different sizes.',
    },
  ] satisfies readonly MissionPillar[],
} as const;

export const aboutVisionData = {
  eyebrow: 'Our Vision',
  title: 'A more connected way to work.',
  paragraphs: [
    'Looking ahead, our long-term vision is a unified work ecosystem built to support individuals managing focused work, agile startups finding structure, and larger organizations coordinating multiple departments.',
    'Rather than layering yet another isolated utility onto overflowing desktops, FOSTER is envisioned as a single dependable environment—clear in visual language, respectful of privacy preferences, and scalable across team structures.',
  ],
  stageCardEyebrow: 'Transparency Note · Stage & Availability',
  stageCardText:
    'The workflows, interfaces, and workspace concepts presented across this website reflect FOSTER’s long-term product direction. Public desktop installers and live multi-organization accounts are currently in active development rather than shipped general-availability releases.',
} as const;

export const aboutPrinciplesList: readonly BrandPrinciple[] = [
  {
    index: '01',
    title: 'People first.',
    description:
      'Software should serve human clarity and collaboration rather than turning everyday teamwork into rigid administrative process.',
  },
  {
    index: '02',
    title: 'Simplicity over complexity.',
    description:
      'Clean hierarchy, monochrome restraint, and readable language keep attention focused on shared work instead of noisy interfaces.',
  },
  {
    index: '03',
    title: 'Meaningful connection.',
    description:
      'Conversations, meetings, files, and deliverables belong in relationship so context never vanishes between tools.',
  },
  {
    index: '04',
    title: 'Thoughtful technology.',
    description:
      'Performance, keyboard accessibility, and responsive engineering form the baseline for dependable software.',
  },
  {
    index: '05',
    title: 'Trust through transparency.',
    description:
      'Communicate honestly about user privacy controls, planned safeguards, and what is operational today versus under development.',
  },
];

export const aboutEcosystemContributions: readonly EcosystemContribution[] = [
  {
    id: 'communication',
    index: '01',
    name: 'Communication',
    contribution:
      'Establishes intentional direct messaging, message requests, and organized team channels as the shared foundation.',
    homeHash: `${siteConfig.routes.home}#communication`,
  },
  {
    id: 'collaboration',
    index: '02',
    name: 'Collaboration',
    contribution:
      'Provides shared workspaces, department structures, and project spaces connecting people around active initiatives.',
    homeHash: `${siteConfig.routes.home}#collaboration`,
  },
  {
    id: 'meetings',
    index: '03',
    name: 'Meetings',
    contribution:
      'Connects real-time voice conversations and video sessions straight to the surrounding threads and decisions.',
    homeHash: `${siteConfig.routes.home}#meetings`,
  },
  {
    id: 'productivity',
    index: '04',
    name: 'Productivity',
    contribution:
      'Organizes tasks, project progress, shared files, and calm activity updates inside the same workspace.',
    homeHash: `${siteConfig.routes.home}#productivity`,
  },
  {
    id: 'security',
    index: '05',
    name: 'Security',
    contribution:
      'Shapes planned privacy defaults, session awareness, and clear distinctions between organization-wide and team access.',
    homeHash: `${siteConfig.routes.home}#security`,
  },
];

export const aboutClosingCta = {
  eyebrow: 'Next Step',
  title: "Let's build a better way to work.",
  description:
    'Discover the ideas and experiences shaping the FOSTER ecosystem.',
} as const;
