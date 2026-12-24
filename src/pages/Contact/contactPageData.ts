import { siteConfig } from '../../constants/siteConfig';

export type EnquiryCategoryId =
  | 'general'
  | 'business-partnerships'
  | 'organisation'
  | 'product-feedback'
  | 'technical-support';

export interface ContactCategoryItem {
  id: EnquiryCategoryId;
  index: string;
  label: string;
  description: string;
  hint: string;
}

export interface ContactFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const contactHeroData = {
  eyebrow: 'Contact',
  title: "Let's start a conversation.",
  description:
    "Have a question, an idea or an opportunity to work together? We'd like to hear from you.",
  deliveryStatusHeadline: 'Enquiry form status',
  deliveryStatusNote:
    'The interactive form below validates inputs locally; automated backend message delivery is not yet connected on this website.',
} as const;

export const contactCategories: readonly ContactCategoryItem[] = [
  {
    id: 'general',
    index: '01',
    label: 'General enquiries',
    description:
      'Questions about FOSTER’s overall direction, mission, or general platform information.',
    hint: 'Routed conceptually to General Enquiries',
  },
  {
    id: 'business-partnerships',
    index: '02',
    label: 'Business and partnerships',
    description:
      'Explore prospective collaborations, ecosystem integrations, or commercial discussions.',
    hint: 'Routed conceptually to Business & Partnerships',
  },
  {
    id: 'organisation',
    index: '03',
    label: 'Organisation enquiries',
    description:
      'Discuss workspace structure, multi-team planning, or organizational requirements.',
    hint: 'Routed conceptually to Organisation Enquiries',
  },
  {
    id: 'product-feedback',
    index: '04',
    label: 'Product feedback',
    description:
      'Share thoughtful suggestions on interface clarity, workflows, and planned desktop capabilities.',
    hint: 'Routed conceptually to Product Feedback',
  },
  {
    id: 'technical-support',
    index: '05',
    label: 'Technical support',
    description:
      'Report website display issues, accessibility feedback, or future technical questions.',
    hint: 'Routed conceptually to Technical Support',
  },
];

export const contactFaqs: readonly ContactFaqItem[] = [
  {
    id: 'learn-more',
    question: 'How can I learn more about FOSTER?',
    answer:
      'Explore the Products page for an overview of FOSTER’s five capabilities, visit the About page to understand our principles and long-term vision, or review interactive workspace previews on the Homepage.',
  },
  {
    id: 'organisations',
    question: 'Is FOSTER available for organisations?',
    answer:
      'Supporting startups, growing businesses, and larger organizations is part of FOSTER’s planned product architecture. However, multi-team desktop builds and organization onboarding plans are currently in development rather than generally available today.',
  },
  {
    id: 'feedback',
    question: 'How can I share product feedback?',
    answer:
      'The Product feedback enquiry category on this page demonstrates our intended intake structure. Live backend submission delivery has not been configured yet on this marketing website.',
  },
  {
    id: 'availability',
    question: 'Where can I find information about availability?',
    answer:
      'Check the Download page for the latest confirmed platform status. Windows is currently marked Coming soon as our first planned desktop platform, and release timing will be announced when ready.',
  },
];

export const contactClosingCta = {
  eyebrow: 'FOSTER Ecosystem',
  title: siteConfig.tagline,
  description:
    'Discover how communication, collaboration, meetings, and productivity come together—or review the principles behind FOSTER.',
} as const;
