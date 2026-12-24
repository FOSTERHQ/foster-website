export const siteConfig = {
  name: 'FOSTER',
  tagline: 'Work better. Grow together.',
  description:
    'A communication and collaboration platform that brings conversations, teams and work into one connected environment.',
  contactEmail: 'contact@foster.example',
  routes: {
    home: '/',
    products: '/products',
    about: '/about',
    download: '/download',
    contact: '/contact',
    privacyPolicy: '/privacy-policy',
    termsOfService: '/terms-of-service',
    cookiePolicy: '/cookie-policy',
  },
  /* Planned placeholder anchors until dedicated pages and authentication are introduced */
  plannedLinks: {
    solutions: '#solutions',
    resources: '#resources',
    signIn: '#sign-in',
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
