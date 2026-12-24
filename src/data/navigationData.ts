import { siteConfig } from '../constants/siteConfig';

export interface NavItem {
  label: string;
  path: string;
}

export const mainNavItems: readonly NavItem[] = [
  { label: 'Home', path: siteConfig.routes.home },
  { label: 'Products', path: siteConfig.routes.products },
  { label: 'About', path: siteConfig.routes.about },
  { label: 'Download', path: siteConfig.routes.download },
  { label: 'Contact', path: siteConfig.routes.contact },
];

export const headerCta: NavItem = {
  label: 'Get FOSTER',
  path: siteConfig.routes.download,
};
