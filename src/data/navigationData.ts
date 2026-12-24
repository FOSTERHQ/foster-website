import { siteConfig } from '../constants/siteConfig';
import { productPillars } from './productData';

export interface NavDropdownItem {
  id: string;
  label: string;
  description: string;
  path: string;
}

export interface NavItem {
  id: 'products' | 'solutions' | 'resources' | 'about';
  label: string;
  path?: string;
  href?: string;
  isPlanned?: boolean;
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
      items: productPillars.map((pillar) => ({
        id: pillar.id,
        label: pillar.eyebrow,
        description: pillar.title,
        path: `${siteConfig.routes.home}#${pillar.id}`,
      })),
      footerLink: {
        label: 'Explore all products',
        path: siteConfig.routes.products,
      },
    },
  },
  {
    id: 'solutions',
    label: 'Solutions',
    href: siteConfig.plannedLinks.solutions,
    isPlanned: true,
  },
  {
    id: 'resources',
    label: 'Resources',
    href: siteConfig.plannedLinks.resources,
    isPlanned: true,
  },
  {
    id: 'about',
    label: 'About',
    path: siteConfig.routes.about,
  },
];

export const headerSignIn = {
  label: 'Sign in',
  href: siteConfig.plannedLinks.signIn,
  isPlanned: true,
} as const;

export const headerCta = {
  label: 'Download FOSTER',
  path: siteConfig.routes.download,
} as const;
