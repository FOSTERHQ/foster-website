import { siteConfig } from '../constants/siteConfig';

export interface FooterLink {
  label: string;
  path: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly FooterLink[];
}

export const footerColumns: readonly FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Overview', path: siteConfig.routes.home },
      { label: 'Products', path: siteConfig.routes.products },
      { label: 'Download', path: siteConfig.routes.download },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About FOSTER', path: siteConfig.routes.about },
      { label: 'Contact', path: siteConfig.routes.contact },
    ],
  },
];

export const footerMeta = {
  tagline: siteConfig.tagline,
  copyright: `© ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.`,
} as const;
