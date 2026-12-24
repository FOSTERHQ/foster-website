import { siteConfig } from '../constants/siteConfig';

export interface FooterLink {
  label: string;
  path: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly FooterLink[];
}

export interface FooterPlannedItem {
  label: string;
  status: string;
}

export interface FooterSocialLink {
  label: string;
  href: string;
}

export const footerColumns: readonly FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Communication', path: `${siteConfig.routes.home}#communication` },
      { label: 'Collaboration', path: `${siteConfig.routes.home}#collaboration` },
      { label: 'Meetings', path: `${siteConfig.routes.home}#meetings` },
      { label: 'Productivity', path: `${siteConfig.routes.home}#productivity` },
      { label: 'Security', path: `${siteConfig.routes.home}#security` },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', path: siteConfig.routes.about },
      { label: 'Contact', path: siteConfig.routes.contact },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Download FOSTER', path: siteConfig.routes.download },
      { label: 'Explore FOSTER', path: siteConfig.routes.products },
      { label: 'Discover the Platform', path: `${siteConfig.routes.home}#ecosystem` },
    ],
  },
];

export const footerLegalItems: readonly FooterPlannedItem[] = [
  { label: 'Privacy Policy', status: 'Planned' },
  { label: 'Terms of Service', status: 'Planned' },
  { label: 'Cookie Policy', status: 'Planned' },
];

/* Only verified external social links belong here once published */
export const footerSocialLinks: readonly FooterSocialLink[] = [];

export const footerMeta = {
  description: siteConfig.description,
  tagline: siteConfig.tagline,
  legalNote: 'Legal pages are planned for a dedicated release.',
  getCopyright: () =>
    `© ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.`,
} as const;
