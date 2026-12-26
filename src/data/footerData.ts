import { siteConfig } from '../constants/siteConfig';

export interface FooterLink {
  label: string;
  path: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly FooterLink[];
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
      { label: 'Solutions', path: siteConfig.routes.solutions },
      { label: 'Changelog', path: siteConfig.routes.changelog },
      { label: 'Roadmap', path: siteConfig.routes.roadmap },
      { label: 'Contact', path: siteConfig.routes.contact },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Resources Hub', path: siteConfig.routes.resources },
      { label: 'Products', path: siteConfig.routes.products },
      { label: 'Features', path: siteConfig.routes.features },
      { label: 'Download FOSTER', path: siteConfig.routes.download },
      { label: 'Discover the Platform', path: `${siteConfig.routes.home}#ecosystem` },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', path: siteConfig.routes.privacyPolicy },
      { label: 'Terms of Service', path: siteConfig.routes.termsOfService },
      { label: 'Cookie Policy', path: siteConfig.routes.cookiePolicy },
    ],
  },
];

/* Only verified external social links belong here once published */
export const footerSocialLinks: readonly FooterSocialLink[] = [];

export const footerMeta = {
  description: siteConfig.description,
  tagline: siteConfig.tagline,
  legalNote: 'Initial website policy drafts pending formal legal review.',
  getCopyright: () =>
    `© ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.`,
} as const;
