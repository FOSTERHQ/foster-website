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
    isPlanned: true,
    plannedInfo: {
      statusLabel: 'Planned section',
      description:
        'Tailored workflows by team and organization size are planned for a future release.',
      nextLabel: 'Explore Products',
      nextPath: siteConfig.routes.products,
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
