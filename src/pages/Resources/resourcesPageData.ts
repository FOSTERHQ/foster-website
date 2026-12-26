import { siteConfig } from '../../constants/siteConfig';

export type ResourceCategoryKey =
  | 'getting-started'
  | 'product-guides'
  | 'help-center'
  | 'faqs'
  | 'platform-info';

export type ResourceFilterCategory = 'all' | ResourceCategoryKey;

export type ResourceStatusLabel =
  | 'Overview'
  | 'In preparation'
  | 'Coming soon'
  | 'FAQ';

export interface ResourceCategoryCardItem {
  id: ResourceCategoryKey;
  index: string;
  title: string;
  description: string;
  sectionId: string;
  itemCountLabel: string;
}

export interface GettingStartedResourceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  status: ResourceStatusLabel;
  path: string;
  linkLabel: string;
}

export interface ProductGuideItem {
  id: string;
  title: string;
  description: string;
  topicArea: string;
  status: 'Overview' | 'In preparation' | 'Coming soon';
  path: string;
  linkLabel: string;
}

export interface HelpCenterTopicItem {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  path: string;
}

export interface ResourcesFaqItem {
  id: string;
  question: string;
  answer: string;
  relatedPath: string;
  relatedLabel: string;
}

export interface PlatformInfoRouteItem {
  id: string;
  title: string;
  routeLabel: string;
  description: string;
  path: string;
}

export interface UnifiedResourceSearchItem {
  id: string;
  title: string;
  description: string;
  category: ResourceCategoryKey;
  categoryLabel: string;
  status: ResourceStatusLabel;
  path?: string;
  faqId?: string;
  actionLabel: string;
}

/* ==========================================================================
   Section 1: Resources Hero & Featured Resource
   ========================================================================== */

export const resourcesHeroData = {
  eyebrow: 'Resources Hub',
  title: 'Everything you need to understand FOSTER.',
  description:
    'Explore helpful information, product guidance and resources designed to help you discover the FOSTER ecosystem.',
  searchLabel: 'Search FOSTER resources',
  searchPlaceholder:
    'Search guides, availability, workspaces, or questions...',
  suggestedTerms: [
    'Direct messaging',
    'Workspaces',
    'Desktop',
    'Meetings',
    'Roles',
  ] as readonly string[],
  featuredResource: {
    badge: 'Featured Overview',
    status: 'Overview' as const,
    title: 'Understanding the FOSTER Product Ecosystem',
    description:
      'Review how Communication, Collaboration, Meetings, Productivity, and Governance connect inside one unified architecture.',
    path: siteConfig.routes.products,
    ctaLabel: 'Explore Products Overview',
    metaNote: 'Updated website architecture overview · Public preview',
  },
} as const;

/* ==========================================================================
   Section 2: Resource Categories
   ========================================================================== */

export const resourceCategoriesData: readonly ResourceCategoryCardItem[] = [
  {
    id: 'getting-started',
    index: '01',
    title: 'Getting Started',
    description:
      'Foundational overviews introducing FOSTER, how its capabilities connect, and the planned desktop direction.',
    sectionId: 'getting-started',
    itemCountLabel: '5 overviews',
  },
  {
    id: 'product-guides',
    index: '02',
    title: 'Product Guides',
    description:
      'Topic-by-topic guidance covering messaging, requests, workspaces, departments, calls, workflows, and roles.',
    sectionId: 'product-guides',
    itemCountLabel: '8 guide topics',
  },
  {
    id: 'help-center',
    index: '03',
    title: 'Help Center',
    description:
      'Clear guidance on common questions, current platform status, availability clarity, and reaching the team.',
    sectionId: 'help-center',
    itemCountLabel: '4 help topics',
  },
  {
    id: 'faqs',
    index: '04',
    title: 'Frequently Asked Questions',
    description:
      'Honest answers addressing FOSTER scope, desktop readiness, organizational support, and direct contact paths.',
    sectionId: 'resources-faq',
    itemCountLabel: '8 answers',
  },
  {
    id: 'platform-info',
    index: '05',
    title: 'Platform Information',
    description:
      'Direct directory linking across every core public route on the FOSTER website.',
    sectionId: 'platform-info',
    itemCountLabel: '6 destinations',
  },
];

/* ==========================================================================
   Section 3: Getting Started
   ========================================================================== */

export const gettingStartedData = {
  eyebrow: '01 · Getting Started',
  title: 'Start with how FOSTER brings work together.',
  description:
    'Browse foundational informational entries explaining what FOSTER is shaping and how each pillar relates to the planned desktop experience.',
  entries: [
    {
      id: 'gs-understanding-foster',
      index: '01',
      title: 'Understanding FOSTER',
      description:
        'Why FOSTER exists, the principles guiding development, and how communication and daily collaboration unite in one environment.',
      status: 'Overview',
      path: siteConfig.routes.about,
      linkLabel: 'Read About FOSTER',
    },
    {
      id: 'gs-product-ecosystem',
      index: '02',
      title: 'Exploring the product ecosystem',
      description:
        'See how Communication, Collaboration, Meetings, Productivity, and Governance connect without fragmented tools.',
      status: 'Overview',
      path: siteConfig.routes.products,
      linkLabel: 'Explore Products',
    },
    {
      id: 'gs-communication',
      index: '03',
      title: 'Understanding communication',
      description:
        'Learn how direct 1:1 threads, screened message requests, group chats, and department channels organize daily messages.',
      status: 'Overview',
      path: `${siteConfig.routes.home}#communication`,
      linkLabel: 'View Communication section',
    },
    {
      id: 'gs-collaboration',
      index: '04',
      title: 'Understanding team collaboration',
      description:
        'See how workspaces, teams, departments, and cross-functional projects operate cleanly under shared organizational structure.',
      status: 'Overview',
      path: `${siteConfig.routes.home}#collaboration`,
      linkLabel: 'View Collaboration section',
    },
    {
      id: 'gs-desktop-experience',
      index: '05',
      title: 'Discovering the planned desktop experience',
      description:
        'Review current platform availability for the dedicated desktop application, beginning with Windows.',
      status: 'Coming soon',
      path: siteConfig.routes.download,
      linkLabel: 'Check Desktop Roadmap',
    },
  ] as readonly GettingStartedResourceItem[],
} as const;

/* ==========================================================================
   Section 4: Product Guides
   ========================================================================== */

export const productGuidesData = {
  eyebrow: '02 · Product Guides',
  title: 'Capability guides & preparation roadmap.',
  description:
    'Inspect structured guide topics covering FOSTER’s planned capabilities. Detailed end-user product manuals are marked honestly alongside their preparation state.',
  entries: [
    {
      id: 'guide-direct-messaging',
      title: 'Direct messaging',
      description:
        'How one-to-one threads keep calm person-to-person conversations distinct from high-volume channels.',
      topicArea: 'Messaging',
      status: 'Overview',
      path: `${siteConfig.routes.features}#features-communication`,
      linkLabel: 'Inspect on Features',
    },
    {
      id: 'guide-message-requests',
      title: 'Message requests',
      description:
        'Intentional review queue planned to let recipients screen unfamiliar outreach before admitting it to main threads.',
      topicArea: 'Messaging',
      status: 'Overview',
      path: `${siteConfig.routes.features}#features-communication`,
      linkLabel: 'Inspect on Features',
    },
    {
      id: 'guide-group-conversations',
      title: 'Group conversations',
      description:
        'Cross-functional multi-participant rooms with contextual file sharing and organized view sections.',
      topicArea: 'Messaging',
      status: 'Overview',
      path: `${siteConfig.routes.features}#features-communication`,
      linkLabel: 'Inspect on Features',
    },
    {
      id: 'guide-org-workspaces',
      title: 'Organization workspaces',
      description:
        'How startups and companies organize people, shared spaces, and initiatives inside one persistent home.',
      topicArea: 'Collaboration',
      status: 'Overview',
      path: `${siteConfig.routes.features}#features-collaboration`,
      linkLabel: 'Inspect on Features',
    },
    {
      id: 'guide-teams-departments',
      title: 'Teams and departments',
      description:
        'Grouping specialized departments alongside cross-team working rooms as organizations expand.',
      topicArea: 'Collaboration',
      status: 'In preparation',
      path: `${siteConfig.routes.solutions}#growing-businesses`,
      linkLabel: 'View Business Solutions',
    },
    {
      id: 'guide-meetings-calls',
      title: 'Meetings and calls',
      description:
        'Planned voice rooms, video meetings, and real-time discussions tied closely to shared project context.',
      topicArea: 'Meetings',
      status: 'Coming soon',
      path: `${siteConfig.routes.features}#features-meetings`,
      linkLabel: 'Inspect Meetings roadmap',
    },
    {
      id: 'guide-productivity-workflows',
      title: 'Productivity and workflows',
      description:
        'Connecting tasks, milestones, shared workspace files, and team follow-through straight back to conversations.',
      topicArea: 'Productivity',
      status: 'In preparation',
      path: `${siteConfig.routes.features}#features-productivity`,
      linkLabel: 'Inspect Workflows preview',
    },
    {
      id: 'guide-roles-permissions',
      title: 'Roles and permissions',
      description:
        'Organizational boundary models across Owner, Admin, Member, and scoped Guest participation.',
      topicArea: 'Governance',
      status: 'In preparation',
      path: `${siteConfig.routes.features}#features-security`,
      linkLabel: 'Inspect Governance matrix',
    },
  ] as readonly ProductGuideItem[],
} as const;

/* ==========================================================================
   Section 5: Help Center
   ========================================================================== */

export const helpCenterData = {
  eyebrow: '03 · Help Center',
  title: 'Guidance & direct contact clarity.',
  description:
    'Find clear pointers on common platform questions, current development status, and how to connect with the FOSTER team directly.',
  topics: [
    {
      id: 'help-common-questions',
      title: 'Common questions',
      description:
        'Browse straightforward answers about FOSTER’s ecosystem, team capabilities, and current scope.',
      actionLabel: 'Browse FAQ section',
      path: '#resources-faq',
    },
    {
      id: 'help-general-info',
      title: 'General platform information',
      description:
        'Explore the mission, brand principles, and high-level architecture shaping the FOSTER platform.',
      actionLabel: 'Read About FOSTER',
      path: siteConfig.routes.about,
    },
    {
      id: 'help-availability',
      title: 'Product availability information',
      description:
        'Review transparent release status for FOSTER Desktop (Windows planned first; public build coming soon).',
      actionLabel: 'View Download page',
      path: siteConfig.routes.download,
    },
    {
      id: 'help-contact',
      title: 'Direct team enquiries',
      description:
        'Have a product question, partnership note, or feedback for FOSTER? Use our website enquiry page.',
      actionLabel: 'Go to Contact page',
      path: siteConfig.routes.contact,
    },
  ] as readonly HelpCenterTopicItem[],
  asideNote:
    'Note: FOSTER does not currently operate an external self-serve ticketing portal while the desktop application remains in active development. Website enquiries are handled via the Contact page.',
} as const;

/* ==========================================================================
   Section 6: Frequently Asked Questions
   ========================================================================== */

export const resourcesFaqs: readonly ResourcesFaqItem[] = [
  {
    id: 'faq-what-is-foster',
    question: 'What is FOSTER?',
    answer:
      'FOSTER is a unified communication and enterprise collaboration software ecosystem being built to bring messaging, team workspaces, voice and video meetings, project workflows, and organizational structure into one calm desktop environment.',
    relatedPath: siteConfig.routes.about,
    relatedLabel: 'Learn more on About',
  },
  {
    id: 'faq-who-is-it-for',
    question: 'Who is FOSTER designed for?',
    answer:
      'FOSTER is designed to scale thoughtfully across individuals, early startups, small teams, growing businesses with multiple departments, and structured organizations needing clear communication and collaboration boundaries.',
    relatedPath: siteConfig.routes.solutions,
    relatedLabel: 'Explore Solutions by team scale',
  },
  {
    id: 'faq-desktop-application',
    question: 'Is FOSTER a desktop application?',
    answer:
      'Yes. The actual FOSTER product is planned as a dedicated desktop software application starting with Windows. Public installers are not yet released; availability updates will be published transparently on the Download page.',
    relatedPath: siteConfig.routes.download,
    relatedLabel: 'Check Download roadmap',
  },
  {
    id: 'faq-communication-planned',
    question: 'What communication capabilities are planned?',
    answer:
      'Planned capabilities include one-to-one direct messaging, screened message requests for unfamiliar outreach, organized group conversations, topic and department channels, inline file sharing, and connected voice and video meetings.',
    relatedPath: siteConfig.routes.features,
    relatedLabel: 'Inspect Features overview',
  },
  {
    id: 'faq-organizations',
    question: 'Can organizations use FOSTER?',
    answer:
      'Organizations and multi-team companies are central to FOSTER’s architecture. Organization workspaces, department structures, member invitations, and explicit role permissions are all planned core modules.',
    relatedPath: `${siteConfig.routes.solutions}#enterprises`,
    relatedLabel: 'See Enterprise Solutions',
  },
  {
    id: 'faq-teams-departments',
    question: 'How will teams and departments work together?',
    answer:
      'Inside an organization workspace, departments maintain dedicated rooms and channels while cross-functional group spaces and shared project workflows keep multiple teams aligned without scattering context across tools.',
    relatedPath: `${siteConfig.routes.features}#features-collaboration`,
    relatedLabel: 'See Collaboration workflow',
  },
  {
    id: 'faq-product-info',
    question: 'Where can I find product information?',
    answer:
      'You can inspect each core pillar on the Products page, explore detailed conceptual capability previews on Features, review team use cases on Solutions, or browse this Resources Hub.',
    relatedPath: siteConfig.routes.products,
    relatedLabel: 'Go to Products',
  },
  {
    id: 'faq-contact-team',
    question: 'How can I contact the FOSTER team?',
    answer:
      'Visit the Contact page to explore enquiry topics—including general questions, organization enquiries, partnerships, and product feedback—and view current contact form configuration status.',
    relatedPath: siteConfig.routes.contact,
    relatedLabel: 'Visit Contact page',
  },
];

/* ==========================================================================
   Section 7: Platform Information
   ========================================================================== */

export const platformInformationData = {
  eyebrow: '04 · Platform Information',
  title: 'Navigate every corner of FOSTER.',
  description:
    'Jump straight to any public page on the website for full product details, team scenarios, desktop readiness, or company information.',
  routes: [
    {
      id: 'route-products',
      title: 'Products',
      routeLabel: '/products',
      description:
        'Overview of Communication, Collaboration, Meetings, Productivity, Security, and connected workflows.',
      path: siteConfig.routes.products,
    },
    {
      id: 'route-features',
      title: 'Features',
      routeLabel: '/features',
      description:
        'Deep capability walkthroughs and conceptual previews of messaging, workspaces, calls, tasks, and roles.',
      path: siteConfig.routes.features,
    },
    {
      id: 'route-solutions',
      title: 'Solutions',
      routeLabel: '/solutions',
      description:
        'How FOSTER supports individuals, startups, small teams, growing businesses, and enterprises.',
      path: siteConfig.routes.solutions,
    },
    {
      id: 'route-about',
      title: 'About',
      routeLabel: '/about',
      description:
        'FOSTER’s story, mission, long-term vision, and core product design principles.',
      path: siteConfig.routes.about,
    },
    {
      id: 'route-download',
      title: 'Download',
      routeLabel: '/download',
      description:
        'Current FOSTER Desktop roadmap status, planned Windows focus, and onboarding outline.',
      path: siteConfig.routes.download,
    },
    {
      id: 'route-contact',
      title: 'Contact',
      routeLabel: '/contact',
      description:
        'Enquiry categories, interactive contact form preview, and platform status guidance.',
      path: siteConfig.routes.contact,
    },
  ] as readonly PlatformInfoRouteItem[],
} as const;

/* ==========================================================================
   Section 8: Final CTA
   ========================================================================== */

export const resourcesCtaData = {
  eyebrow: 'Need More Clarity?',
  title: 'Still have questions about FOSTER?',
  description:
    "We're building a more connected way to work. Get in touch to learn more about the platform.",
  ctaLabel: 'Contact FOSTER',
  ctaPath: siteConfig.routes.contact,
  secondaryLabel: 'Check Desktop Roadmap',
  secondaryPath: siteConfig.routes.download,
} as const;

/* ==========================================================================
   Unified Search Index & Pure Filter Helpers
   ========================================================================== */

export function getSearchableResources(): UnifiedResourceSearchItem[] {
  const categoryLabels: Record<ResourceCategoryKey, string> = {
    'getting-started': 'Getting Started',
    'product-guides': 'Product Guides',
    'help-center': 'Help Center',
    faqs: 'FAQs',
    'platform-info': 'Platform Info',
  };

  const gettingStartedItems: UnifiedResourceSearchItem[] =
    gettingStartedData.entries.map((entry) => ({
      id: entry.id,
      title: entry.title,
      description: entry.description,
      category: 'getting-started',
      categoryLabel: categoryLabels['getting-started'],
      status: entry.status,
      path: entry.path,
      actionLabel: entry.linkLabel,
    }));

  const guideItems: UnifiedResourceSearchItem[] =
    productGuidesData.entries.map((entry) => ({
      id: entry.id,
      title: entry.title,
      description: `${entry.topicArea}: ${entry.description}`,
      category: 'product-guides',
      categoryLabel: categoryLabels['product-guides'],
      status: entry.status,
      path: entry.path,
      actionLabel: entry.linkLabel,
    }));

  const helpItems: UnifiedResourceSearchItem[] = helpCenterData.topics.map(
    (entry) => ({
      id: entry.id,
      title: entry.title,
      description: entry.description,
      category: 'help-center',
      categoryLabel: categoryLabels['help-center'],
      status: 'Overview',
      path: entry.path,
      actionLabel: entry.actionLabel,
    }),
  );

  const faqItems: UnifiedResourceSearchItem[] = resourcesFaqs.map((entry) => ({
    id: entry.id,
    title: entry.question,
    description: entry.answer,
    category: 'faqs',
    categoryLabel: categoryLabels.faqs,
    status: 'FAQ',
    faqId: entry.id,
    actionLabel: 'Open answer below',
  }));

  const platformItems: UnifiedResourceSearchItem[] =
    platformInformationData.routes.map((entry) => ({
      id: entry.id,
      title: entry.title,
      description: entry.description,
      category: 'platform-info',
      categoryLabel: categoryLabels['platform-info'],
      status: 'Overview',
      path: entry.path,
      actionLabel: `Open ${entry.title}`,
    }));

  return [
    ...gettingStartedItems,
    ...guideItems,
    ...helpItems,
    ...faqItems,
    ...platformItems,
  ];
}

export function filterResources(
  items: readonly UnifiedResourceSearchItem[],
  query: string,
  category: ResourceFilterCategory,
): UnifiedResourceSearchItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      item.status.toLowerCase().includes(normalizedQuery)
    );
  });
}
