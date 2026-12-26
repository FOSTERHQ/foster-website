import { siteConfig } from '../constants/siteConfig';

export interface LegalSectionItem {
  id: string;
  number: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface LegalDocumentData {
  id: 'privacy' | 'terms' | 'cookies';
  route: string;
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  draftNotice: string;
  pendingPlaceholders: readonly string[];
  sections: readonly LegalSectionItem[];
}

export const relatedLegalPages = [
  { label: 'Privacy Policy', path: siteConfig.routes.privacyPolicy },
  { label: 'Terms of Service', path: siteConfig.routes.termsOfService },
  { label: 'Cookie Policy', path: siteConfig.routes.cookiePolicy },
] as const;

export const privacyPolicyData: LegalDocumentData = {
  id: 'privacy',
  route: siteConfig.routes.privacyPolicy,
  eyebrow: 'Legal · Draft Document',
  title: 'Privacy Policy',
  intro:
    'This initial draft Privacy Policy describes how the FOSTER marketing website currently handles visitor information and clearly separates current static website behaviour from planned future capabilities.',
  lastUpdated: 'December 24, 2026',
  draftNotice:
    'Initial website draft — not legal advice. Bracketed items ([To Be Confirmed]) represent entity, contact, retention, and statutory details requiring verification by qualified legal counsel before production launch.',
  pendingPlaceholders: [
    'Legal entity name ([Legal Entity Name — To Be Confirmed])',
    'Registered business office address ([Business Address — To Be Confirmed])',
    'Verified privacy contact email ([Privacy Email — To Be Confirmed])',
    'Jurisdiction-specific statutory rights & supervisory authority details',
    'Confirmed retention timelines once a contact backend or accounts launch',
  ],
  sections: [
    {
      id: 'introduction-scope',
      number: '01',
      title: 'Introduction and scope',
      paragraphs: [
        'FOSTER ("we", "our", "us") publishes this website to introduce the planned FOSTER communication and enterprise collaboration ecosystem. Operator entity details are pending final legal registration confirmation ([Legal Entity Name — To Be Confirmed]).',
        'This Privacy Policy applies solely to the FOSTER public marketing website. Separate privacy disclosures will accompany any future release of the standalone FOSTER Desktop application or organizational workspace services.',
      ],
    },
    {
      id: 'website-information-collected',
      number: '02',
      title: 'Information collected through the website',
      paragraphs: [
        'You can browse this marketing website without signing into an account or submitting personal details. The website currently does not run behavioral analytics suites, user profiling tools, or visitor registration flows.',
        'When your browser loads this site from its hosting provider or requests font stylesheets from Google Fonts, standard HTTP network metadata (such as IP address, browser type, requested URL, and timestamp) may be processed temporarily by hosting or content-delivery infrastructure in accordance with routine web delivery.',
      ],
    },
    {
      id: 'contact-form-information',
      number: '03',
      title: 'Information entered in the Contact form',
      paragraphs: [
        'The Contact page displays form fields for full name, email address, enquiry category, subject, and message strictly for client-side input validation and interface demonstration.',
        'At the time of this policy draft, no backend contact server or database endpoint is connected on the website. Information entered into the Contact form remains solely inside browser session state and is not transmitted to us or stored externally.',
        'If backend message delivery is enabled in a future release, this Privacy Policy will be updated to explain where submitted enquiries are routed, who has access to them, and how long they are kept.',
      ],
    },
    {
      id: 'how-information-is-used',
      number: '04',
      title: 'How information is used',
      paragraphs: [
        'Because visitor enquiry submission and user account systems are not live on the marketing website today, no submitted personal enquiry records are processed by FOSTER.',
        'Should an enquiry channel be activated later, submitted details would be intended only to review and respond to direct questions regarding FOSTER, partnerships, organizational planning, or website feedback.',
      ],
    },
    {
      id: 'data-storage-retention',
      number: '05',
      title: 'Data storage and retention',
      paragraphs: [
        'This marketing website does not currently maintain a database of visitor profiles or saved Contact form submissions.',
        'Where web hosting infrastructure generates transient operational access logs, retention follows the confirmed hosting configuration ([Confirmed Infrastructure Retention Schedule — To Be Confirmed]). Specific business enquiry retention rules will be defined prior to connecting live form handling.',
      ],
    },
    {
      id: 'third-party-services',
      number: '06',
      title: 'Third-party services',
      paragraphs: [
        'This website references Google Fonts (fonts.googleapis.com and fonts.gstatic.com) to serve the Poppins typeface. No third-party marketing pixels, advertising networks, analytics platforms, or CRM form processors are installed in the website codebase.',
      ],
    },
    {
      id: 'cookies-technologies',
      number: '07',
      title: 'Cookies and similar technologies',
      paragraphs: [
        'Inspection of the website frontend code confirms that no JavaScript cookies, localStorage keys, sessionStorage tracking tokens, or advertising identifiers are written by FOSTER. For full details, please review our Cookie Policy.',
      ],
    },
    {
      id: 'data-security-practices',
      number: '08',
      title: 'Data security practices',
      paragraphs: [
        'Because user accounts, authentication tokens, and form submission backends are not active on this marketing site, no customer data stores exist here. FOSTER does not represent that unverified encryption, certifications, or live server-side security pipelines are currently operational on this site.',
      ],
    },
    {
      id: 'user-privacy-rights',
      number: '09',
      title: 'User privacy rights',
      paragraphs: [
        'Depending on applicable regional laws ([Governing Privacy Jurisdiction — To Be Confirmed]), individuals may hold rights relating to access, correction, erasure, restriction, or objection concerning personal data held by an organization.',
        'Once live enquiry channels or application accounts become available, clear instructions for submitting privacy requests will be published here.',
      ],
    },
    {
      id: 'policy-updates',
      number: '10',
      title: 'Policy updates',
      paragraphs: [
        'We will revise this Privacy Policy whenever website data practices change, backend form handling is introduced, or the FOSTER desktop software becomes publicly available. The date near the top of this page reflects the latest draft update.',
      ],
    },
    {
      id: 'privacy-contact',
      number: '11',
      title: 'Contact details for privacy enquiries',
      paragraphs: [
        'Verified privacy contact details are pending legal and operational finalization:',
      ],
      bullets: [
        'Entity: [Legal Entity Name — To Be Confirmed]',
        'Mailing Address: [Registered Business Address — To Be Confirmed]',
        'Privacy Contact Email: [Verified Privacy Email — To Be Confirmed]',
      ],
    },
  ],
};

export const termsOfServiceData: LegalDocumentData = {
  id: 'terms',
  route: siteConfig.routes.termsOfService,
  eyebrow: 'Legal · Draft Document',
  title: 'Terms of Service',
  intro:
    'These initial draft Terms of Service govern access to and use of the FOSTER informational marketing website. They apply exclusively to this website and do not govern unreleased desktop software.',
  lastUpdated: 'December 24, 2026',
  draftNotice:
    'Initial website draft — not legal advice. Placeholders ([To Be Confirmed]) for company entity, contact information, and governing jurisdiction must be completed after legal counsel review.',
  pendingPlaceholders: [
    'Registered legal entity owning FOSTER website & brand ([Legal Entity Name — To Be Confirmed])',
    'Governing law country/state and venue ([Governing Law & Jurisdiction — To Be Confirmed])',
    'Official legal notice email and physical address ([Legal Contact — To Be Confirmed])',
  ],
  sections: [
    {
      id: 'acceptance-of-terms',
      number: '01',
      title: 'Acceptance of terms',
      paragraphs: [
        'By accessing or browsing the FOSTER website, you agree to observe these Terms of Service and applicable laws. If you do not agree with these terms, please discontinue use of the website.',
      ],
    },
    {
      id: 'website-purpose-scope',
      number: '02',
      title: 'Website purpose & distinction from software',
      paragraphs: [
        'This website serves strictly as an informational overview introducing FOSTER’s brand identity, visual design direction, and planned product ecosystem across communication, collaboration, meetings, productivity, and security.',
        'The website is distinct from the future FOSTER Desktop application. Nothing on this website grants a software license, guarantees service-level availability, or incorporates terms for software applications that have not yet been publicly released.',
      ],
    },
    {
      id: 'intellectual-property',
      number: '03',
      title: 'Intellectual property',
      paragraphs: [
        'The FOSTER name, the tagline "Work better. Grow together.", the geometric F logo marks, interface compositions, written descriptions, and visual design assets displayed on this site belong to FOSTER ([Legal Entity Name — To Be Confirmed]) or its respective licensors unless otherwise noted.',
        'No trademark, copyright, or asset rights are transferred or licensed to visitors merely by browsing this site.',
      ],
    },
    {
      id: 'permitted-use',
      number: '04',
      title: 'Permitted website use',
      paragraphs: [
        'You may browse website pages for personal research, evaluation of FOSTER’s planned product direction, or prospective business and partnership consideration.',
      ],
    },
    {
      id: 'prohibited-activities',
      number: '05',
      title: 'Prohibited activities',
      paragraphs: ['While using this website, you agree not to:'],
      bullets: [
        'Attempt to interfere with, disrupt, probe, or overload website infrastructure.',
        'Scrape, mirror, or systematically reproduce site assets or brand marks for deceptive or misleading purposes.',
        'Misrepresent FOSTER’s affiliation, endorsement, or unreleased product readiness.',
      ],
    },
    {
      id: 'third-party-links',
      number: '06',
      title: 'Third-party links',
      paragraphs: [
        'This website does not intentionally embed third-party advertising networks. Should any future external links appear, those external destinations operate under their own separate terms and privacy practices outside FOSTER’s control.',
      ],
    },
    {
      id: 'product-descriptions',
      number: '07',
      title: 'Product descriptions and availability',
      paragraphs: [
        'Workspace previews, communication flows, meeting concepts, task interfaces, and platform roadmaps (including Windows — Coming soon and uncommitted exploratory mentions of macOS or Linux) represent illustrative product direction only.',
        'Features, schedules, supported platforms, and pricing have not been finalized and may evolve or change without prior obligation.',
      ],
    },
    {
      id: 'disclaimer-of-warranties',
      number: '08',
      title: 'Disclaimer of warranties',
      paragraphs: [
        'To the fullest extent permitted by applicable law, this informational website and its contents are provided on an "as available" and "as is" basis without warranties of completeness, accuracy, merchantability, or fitness for a particular purpose.',
      ],
    },
    {
      id: 'limitation-of-liability',
      number: '09',
      title: 'Limitation of liability',
      paragraphs: [
        'To the extent permitted by applicable law, FOSTER ([Legal Entity Name — To Be Confirmed]) will not be liable for indirect, incidental, consequential, or business-interruption damages arising out of reliance on conceptual product materials published on this informational website.',
      ],
    },
    {
      id: 'changes-to-terms',
      number: '10',
      title: 'Changes to terms',
      paragraphs: [
        'We may revise these website Terms of Service from time to time—especially ahead of public desktop software launches or organizational account registration. Continued website browsing after an update indicates acceptance of the revised terms.',
      ],
    },
    {
      id: 'governing-law',
      number: '11',
      title: 'Governing law and jurisdiction',
      paragraphs: [
        'These Terms of Service shall be governed by and construed in accordance with the laws of [Governing Law & Jurisdiction — To Be Confirmed], without regard to conflict-of-law provisions.',
      ],
    },
    {
      id: 'terms-contact',
      number: '12',
      title: 'Contact information',
      paragraphs: ['Official legal notices and enquiries will be directed once confirmed to:'],
      bullets: [
        'Operator: [Legal Entity Name — To Be Confirmed]',
        'Address: [Registered Business Address — To Be Confirmed]',
        'Legal Contact: [Verified Legal Contact Email — To Be Confirmed]',
      ],
    },
  ],
};

export const cookiePolicyData: LegalDocumentData = {
  id: 'cookies',
  route: siteConfig.routes.cookiePolicy,
  eyebrow: 'Legal · Draft Document',
  title: 'Cookie Policy',
  intro:
    'This Cookie Policy explains accurately what cookies are and reflects the actual verified cookie and browser-storage behaviour of the current FOSTER marketing website.',
  lastUpdated: 'December 24, 2026',
  draftNotice:
    'Initial website draft — verified against static frontend code (zero analytics, tracking, or JavaScript cookies implemented today). Bracketed operator/contact placeholders require legal confirmation.',
  pendingPlaceholders: [
    'Legal entity name ([Legal Entity Name — To Be Confirmed])',
    'Verified cookie/privacy contact email ([Privacy Email — To Be Confirmed])',
    'Hosting-layer cookie notice updates if a CDN or consent manager is later added',
  ],
  sections: [
    {
      id: 'what-cookies-are',
      number: '01',
      title: 'What cookies are',
      paragraphs: [
        'Cookies are small text files that a website or web server asks your browser to store on your device so preferences, sessions, or technical requests can be remembered across page loads.',
      ],
    },
    {
      id: 'actual-cookie-usage',
      number: '02',
      title: 'Cookies used on this website today',
      paragraphs: [
        'Direct inspection of the FOSTER website source code shows that our application scripts do not set any cookies, localStorage records, or sessionStorage tracking items.',
        'All interactive previews, search filters, tabs, and accordion controls across the FOSTER website operate strictly in temporary React memory inside the active browser tab and reset when you leave or refresh the page.',
      ],
    },
    {
      id: 'essential-vs-optional',
      number: '03',
      title: 'Essential versus optional cookies',
      paragraphs: [
        'This website does not load analytics cookies, advertising cookies, cross-site tracking pixels, or profiling scripts. No optional or marketing cookie consent prompt is required today because no non-essential cookies are placed.',
        'Depending on how the site is hosted in production, infrastructure providers could set strictly technical security or load-balancing cookies required purely to deliver web pages reliably.',
      ],
    },
    {
      id: 'third-party-cookies',
      number: '04',
      title: 'Third-party resources',
      paragraphs: [
        'The website stylesheet header loads the Poppins font family from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). FOSTER does not deploy third-party advertising networks or social-media tracking pixels on this site.',
      ],
    },
    {
      id: 'manage-preferences',
      number: '05',
      title: 'How you can manage cookie preferences',
      paragraphs: [
        'Modern web browsers let you inspect, block, or clear cookies stored by any website directly through browser privacy settings. Blocking all cookies will not break browsing functionality on this static marketing website.',
      ],
    },
    {
      id: 'cookie-policy-updates',
      number: '06',
      title: 'Policy updates',
      paragraphs: [
        'If optional analytics tools, user sign-in sessions, or preference cookies are added in future releases, this Cookie Policy will be updated and appropriate disclosure controls introduced before those technologies take effect.',
      ],
    },
    {
      id: 'cookie-contact',
      number: '07',
      title: 'Related policies & contact',
      paragraphs: [
        'Please read our Privacy Policy and Terms of Service alongside this Cookie Policy. Confirmed operator details pending legal finalization: [Legal Entity Name — To Be Confirmed] / [Verified Privacy Email — To Be Confirmed].',
      ],
    },
  ],
};
