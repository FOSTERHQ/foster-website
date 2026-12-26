export const siteConfig = {
  name: 'FOSTER',
  tagline: 'Work better. Grow together.',
  description:
    'A communication and collaboration platform that brings conversations, teams and work into one connected environment.',
  /* Placeholder contact email — not rendered live on website until verified */
  contactEmail: 'contact@foster.example',
  /* Confirmed production origin; configure VITE_SITE_URL at build time once finalized */
  siteUrl: (import.meta.env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, ''),
  routes: {
    home: '/',
    products: '/products',
    features: '/features',
    solutions: '/solutions',
    resources: '/resources',
    about: '/about',
    download: '/download',
    contact: '/contact',
    privacyPolicy: '/privacy-policy',
    termsOfService: '/terms-of-service',
    cookiePolicy: '/cookie-policy',
  },
  brandAssets: {
    logoDark: '/brand/foster-logo.svg',
    logoLight: '/brand/foster-logo-white.svg',
    logoTaglineDark: '/brand/foster-horizontal-tagline.svg',
    logoTaglineLight: '/brand/foster-horizontal-tagline-white.svg',
    symbol: '/brand/foster-symbol.svg',
    symbolWhite: '/brand/foster-symbol-white.svg',
    stackedDark: '/brand/foster-stacked.svg',
    stackedLight: '/brand/foster-stacked-white.svg',
    stackedCompactDark: '/brand/foster-stacked-compact.svg',
    stackedCompactLight: '/brand/foster-stacked-compact-white.svg',
    wordmarkDark: '/brand/foster-wordmark.svg',
    wordmarkLight: '/brand/foster-wordmark-white.svg',
    appIcon: '/brand/foster-app-icon.svg',
    appIconInverse: '/brand/foster-app-icon-inverse.svg',
  },
} as const;
