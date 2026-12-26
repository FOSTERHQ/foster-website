import { siteConfig } from '../constants/siteConfig';
import { productPillars } from './productData';

export interface NavDropdownItem {
  id: string;
  label: string;
  description: string;
  path: string;
}

export interface PlannedNavInfo {
  statusLabel: string;
  description: string;
  nextLabel: string;
  nextPath: string;
}

export interface NavItem {
  id: 'products' | 'solutions' | 'resources' | 'about';
  label: string;
  path?: string;
  href?: string;
  isPlanned?: boolean;
  plannedInfo?: PlannedNavInfo;
  dropdown?: {
    items: readonly NavDropdownItem[];
    footerLink: {
      label: string;
      path: string;
    };
  };
}

export const mainNavItems: readonly NavItem[] = [
  {
    id: 'products',
    label: 'Products',
    path: siteConfig.routes.products,
    dropdown: {
      items: [
        ...productPillars.map((pillar) => ({
          id: pillar.id,
          label: pillar.eyebrow,
          description: pillar.title,
          path: `${siteConfig.routes.home}#${pillar.id}`,
        })),
        {
          id: 'features',
          label: 'Features',
          description:
            'Explore planned capabilities across messaging, teams, meetings & workflows.',
          path: siteConfig.routes.features,
        },
      ],
      footerLink: {
        label: 'Explore all products',
        path: siteConfig.routes.products,
      },
    },
  },
  {
    id: 'solutions',
    label: 'Solutions',
    path: siteConfig.routes.solutions,
    dropdown: {
      items: [
        {
          id: 'individuals',
          label: 'Individuals',
          description:
            'Direct messaging, clean threads, and personal workspace organization.',
          path: `${siteConfig.routes.solutions}#individuals`,
        },
        {
          id: 'startups',
          label: 'Startups',
          description:
            'Fast, centralized team spaces and shared execution from day one.',
          path: `${siteConfig.routes.solutions}#startups`,
        },
        {
          id: 'small-teams',
          label: 'Small Teams',
          description:
            'Connected group chats, tasks, meetings, and shared files in one rhythm.',
          path: `${siteConfig.routes.solutions}#small-teams`,
        },
        {
          id: 'growing-businesses',
          label: 'Growing Businesses',
          description:
            'Multi-department workspaces, clear roles, and cross-team coordination.',
          path: `${siteConfig.routes.solutions}#growing-businesses`,
        },
        {
          id: 'enterprises',
          label: 'Enterprises',
          description:
            'Structured organization-level workspaces, invitations, and permissions.',
          path: `${siteConfig.routes.solutions}#enterprises`,
        },
        {
          id: 'solutions-ecosystem',
          label: 'Connected Ecosystem',
          description:
            'See how communication, teams, meetings, and productivity unify.',
          path: `${siteConfig.routes.solutions}#solutions-ecosystem`,
        },
      ],
      footerLink: {
        label: 'Explore all solutions',
        path: siteConfig.routes.solutions,
      },
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    isPlanned: true,
    plannedInfo: {
      statusLabel: 'Planned section',
      description:
        'Documentation and product guides are in preparation. Reach out for questions.',
      nextLabel: 'Contact FOSTER',
      nextPath: siteConfig.routes.contact,
    },
  },
  {
    id: 'about',
    label: 'About',
    path: siteConfig.routes.about,
  },
];

export const headerSignIn = {
  id: 'sign-in',
  label: 'Sign in',
  isPlanned: true,
  plannedInfo: {
    statusLabel: 'Planned access',
    description:
      'FOSTER workspace sign-in will open alongside the desktop application release.',
    nextLabel: 'View platform status',
    nextPath: siteConfig.routes.download,
  },
} as const;

export const headerCta = {
  label: 'Download FOSTER',
  path: siteConfig.routes.download,
} as const;
