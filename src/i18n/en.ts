import { CORPORATE_EMAIL } from '../config/corporate';
import { TranslationContent } from './types';

export const en: TranslationContent = {
  meta: {
    title: 'OASIS FINTECH HOLDINGS LTD | ADGM Treasury & Holding Operations',
    description:
      'OASIS FINTECH HOLDINGS LTD — A Private Company Limited By Shares established in Abu Dhabi Global Market (ADGM), dedicated to treasury planning and operations, cash and liquidity management, and holding company activities.',
  },
  nav: {
    homeLabel: 'OASIS FINTECH HOLDINGS LTD Home',
    whatWeDo: 'What We Do',
    activities: 'Core Activities',
    governance: 'ADGM & Governance',
    team: 'Meet the Team',
    contact: 'Contact',
    cta: 'Corporate Inquiry',
    langToggleAria: 'Switch language to Arabic',
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
  },
  hero: {
    kicker: 'Abu Dhabi Global Market (ADGM) · Private Company Limited By Shares',
    headline: 'Institutional Treasury & Holding Stewardship',
    subheadline:
      'OASIS FINTECH HOLDINGS LTD anchors disciplined treasury planning, cash and liquidity management, and holding company governance from Sky Tower on Al Reem Island, Abu Dhabi.',
    primaryCta: 'Corporate Inquiry',
    secondaryCta: 'Explore Core Activities',
    directEmailLabel: 'Direct Desk',
    facts: [
      {
        label: 'Jurisdiction',
        value: 'Abu Dhabi Global Market (ADGM)',
      },
      {
        label: 'Legal Structure',
        value: 'Private Company Limited By Shares',
      },
      {
        label: 'Registered Premises',
        value: 'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Al Reem Island',
      },
    ],
    imageAlt:
      'Contemporary glass financial towers along the Al Reem Island waterfront in Abu Dhabi at twilight',
  },
  overview: {
    kicker: 'At a Glance',
    title: 'Lending expertise with institutional discipline',
    intro:
      'Find out how we support licensed lenders, how we run our treasury and holding activities, and who leads the company.',
    linkLabel: 'Read more',
    cards: [
      {
        page: 'whatWeDo',
        title: 'What We Do',
        body: 'Lending as a service and credit scoring for licensed banks and financial institutions.',
      },
      {
        page: 'activities',
        title: 'Core Activities',
        body: 'Treasury planning, cash and liquidity management, and holding company activities.',
      },
      {
        page: 'governance',
        title: 'ADGM & Governance',
        body: 'Our registered presence in Abu Dhabi Global Market and the principles we operate by.',
      },
      {
        page: 'team',
        title: 'Meet the Team',
        body: 'The founders and senior leaders behind the company.',
      },
    ],
  },
  whatWeDo: {
    meta: {
      title: 'What We Do | OASIS FINTECH HOLDINGS LTD',
      description:
        'OASIS FINTECH HOLDINGS LTD provides lending as a service and credit scoring services to licensed banks and financial institutions.',
    },
    kicker: 'Our Services',
    title: 'What We Do',
    intro:
      'We help licensed banks and financial institutions offer digital lending. We bring the scoring, the technology and the day-to-day credit operations, and our partners bring the licence.',
    lending: {
      title: 'Lending as a Service',
      intro:
        'A ready-made lending operation that a licensed partner can offer to its own customers without building one from scratch.',
      stepsTitle: 'How it works',
      steps: [
        {
          title: 'Set up the product',
          body: 'We agree the loan sizes, terms and eligibility rules with our partner, in line with its credit policy and the regulations it follows.',
        },
        {
          title: 'Receive the application',
          body: 'Customers apply through a digital channel, which connects to our platform by API.',
        },
        {
          title: 'Assess the credit risk',
          body: 'Each application goes through the eligibility rules and the credit score before a decision is returned.',
        },
        {
          title: 'Service the loan',
          body: 'We support repayments, customer reminders and collections until the loan is closed, following our partner’s policies and the law.',
        },
      ],
      includedTitle: 'What our partners get',
      included: [
        'Credit product design and policy support',
        'A lending platform that connects by API',
        'Automated credit decisions',
        'Repayment follow-up and collections support',
        'Portfolio and performance reporting',
        'A team with experience in consumer lending across several markets',
      ],
    },
    scoring: {
      title: 'Credit Scoring Services',
      intro:
        'A scoring model and decision engine that we develop, put in place and manage. Partners can use it as part of our lending service or with their own lending process.',
      items: [
        {
          title: 'Scorecard design',
          body: 'We build a scorecard around the partner’s product, customers and appetite for risk, with clear reasons behind every point.',
        },
        {
          title: 'Data assessment',
          body: 'We bring together credit bureau reports, income and employment details to form one view of each applicant.',
        },
        {
          title: 'Decision engine',
          body: 'The engine applies the eligibility rules, the score and the limits in the same way to every application.',
        },
        {
          title: 'Monitoring and tuning',
          body: 'We compare the scores with actual repayments and adjust the model as results come in.',
        },
      ],
    },
    roles: {
      title: 'Who does what',
      intro:
        'Every partnership rests on a clear split between the licensed institution and the services we provide.',
      partnerTitle: 'Our licensed partner',
      partner: [
        'Provides the financing to customers under its own licence',
        'Owns and approves the credit policy',
        'Carries out the regulated banking services',
      ],
      oasisTitle: 'Oasis',
      oasis: [
        'Develops and manages the scoring model and decision engine',
        'Runs the lending platform and credit operations',
        'Reports on how the portfolio performs',
      ],
      note: 'OASIS FINTECH HOLDINGS LTD is not a bank and does not take deposits. Regulated financial services are provided by our licensed partners.',
    },
    ctaTitle: 'Talk to us about lending or credit scoring',
    ctaBody:
      'If you are a bank or a licensed financial institution, tell us what you want to offer and we will explain how we can support it.',
  },
  pillars: {
    meta: {
      title: 'Core Activities | OASIS FINTECH HOLDINGS LTD',
      description:
        'Treasury planning and operations, cash and liquidity management, and holding company activities at OASIS FINTECH HOLDINGS LTD.',
    },
    sectionKicker: 'Licensed Business Activities',
    sectionTitle: 'Three Interlocking Pillars of Financial Discipline',
    sectionIntro:
      'Every operational workflow at OASIS FINTECH HOLDINGS LTD is structured around three foundational mandates established within Abu Dhabi Global Market.',
    items: [
      {
        index: '01',
        id: 'planning',
        title: 'Treasury Planning and Operations',
        subtitle: 'Forecasting · Controls · Settlement Architecture',
        summary:
          'Forward-looking financial modeling, structured treasury execution, and centralized internal controls built for long-term institutional continuity.',
        description:
          'We maintain rigorous frameworks for medium- and long-horizon treasury planning, aligning funding schedules, obligation matching, and operational execution under verifiable corporate governance.',
        capabilities: [
          'Structured multi-horizon cash-flow and obligation forecasting',
          'Centralized treasury operating procedures and settlement oversight',
          'Cross-entity funding alignment and operational risk controls',
        ],
        imageAlt: 'Minimalist executive boardroom and travertine corridor inside a financial tower',
        imageCaption: 'Fig. 01 — Structured Treasury Planning & Operations',
      },
      {
        index: '02',
        id: 'liquidity',
        title: 'Treasury Cash and Liquidity Management',
        subtitle: 'Reserves · Fluidity · Counterparty Discipline',
        summary:
          'Active stewardship of cash reserves, liquidity buffers, and working-capital deployment to preserve stability across market cycles.',
        description:
          'Liquidity resilience stands at the center of our balance-sheet philosophy. Our cash management discipline calibrates reserve visibility, capital deployment efficiency, and counterparty exposure thresholds.',
        capabilities: [
          'Consolidated cash visibility and reserve adequacy monitoring',
          'Disciplined working-capital allocation and liquidity tiering',
          'Prudent counterparty exposure limits and maturity matching',
        ],
        imageAlt:
          'Geometric steel and dark glass facade of a modern financial skyscraper catching warm sunset light',
        imageCaption: 'Fig. 02 — Treasury Cash & Liquidity Management',
      },
      {
        index: '03',
        id: 'holding',
        title: 'Activities of Holding Companies',
        subtitle: 'Ownership · Capital Governance · Continuity',
        summary:
          'Long-horizon corporate stewardship, capital structure oversight, and strategic alignment across group participations.',
        description:
          'Operating as a Private Company Limited By Shares in ADGM, OASIS FINTECH HOLDINGS LTD serves as an institutional holding platform dedicated to balance-sheet durability and subsidiary governance.',
        capabilities: [
          'Long-horizon capital allocation and ownership stewardship',
          'Coordinated subsidiary oversight and institutional reporting standards',
          'Balance-sheet resilience and structural corporate continuity',
        ],
        imageAlt:
          'Monolithic limestone and dark marble institutional headquarters atrium bathed in natural light',
        imageCaption: 'Fig. 03 — Institutional Holding Company Activities',
      },
    ],
  },
  adgm: {
    meta: {
      title: 'ADGM & Governance | OASIS FINTECH HOLDINGS LTD',
      description:
        'The registered presence of OASIS FINTECH HOLDINGS LTD in Abu Dhabi Global Market (ADGM) and the governance principles it operates by.',
    },
    sectionKicker: 'ADGM Presence & Operational Discipline',
    sectionTitle: 'Rooted in Abu Dhabi Global Market',
    sectionIntro:
      'Positioned at Sky Tower in Shams Abu Dhabi on Al Reem Island, OASIS FINTECH HOLDINGS LTD pairs common-law regulatory clarity with disciplined treasury and holding governance.',
    imageAlt:
      'Wide twilight skyline view of modern financial glass towers overlooking Al Reem Island waterfront in Abu Dhabi',
    imageCaption: 'Al Reem Island Financial District · Abu Dhabi Global Market (ADGM)',
    entityCardTitle: 'Corporate Profile & Registered Footing',
    entityRows: [
      {
        label: 'Legal Entity Name',
        value: 'OASIS FINTECH HOLDINGS LTD',
      },
      {
        label: 'Entity Classification',
        value: 'Private Company Limited By Shares',
      },
      {
        label: 'Jurisdiction',
        value: 'Abu Dhabi Global Market (ADGM)',
      },
      {
        label: 'Registered Premises',
        value:
          'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Shams Abu Dhabi, Al Reem Island, Abu Dhabi, UAE',
      },
      {
        label: 'Official Email',
        value: CORPORATE_EMAIL,
      },
    ],
    disciplinesTitle: 'Institutional Operating Principles',
    disciplines: [
      {
        id: 'governance',
        index: '01',
        title: 'Structured Governance',
        summary:
          'Clear separation of treasury oversight, authorization thresholds, and holding-level accountability aligned with ADGM corporate standards.',
        points: [
          'Documented internal control matrices and dual-review execution',
          'Transparent corporate record-keeping and statutory compliance',
        ],
      },
      {
        id: 'risk',
        index: '02',
        title: 'Risk & Counterparty Discipline',
        summary:
          'Conservative liquidity buffering, concentration thresholds, and continuous exposure assessment across cash and operational obligations.',
        points: [
          'Prudent counterparty vetting and maturity profile monitoring',
          'Resilience-tested liquidity reserves for uninterrupted readiness',
        ],
      },
      {
        id: 'efficiency',
        index: '03',
        title: 'Capital Efficiency',
        summary:
          'Coordinated deployment of holding capital and consolidated treasury liquidity to reduce idle drag while preserving core safety margins.',
        points: [
          'Centralized treasury visibility across group cash positions',
          'Disciplined alignment between long-term capital and short-term liquidity',
        ],
      },
    ],
  },
  contact: {
    meta: {
      title: 'Contact | OASIS FINTECH HOLDINGS LTD',
      description:
        'Contact OASIS FINTECH HOLDINGS LTD at Sky Tower, Al Reem Island, Abu Dhabi, or send a corporate inquiry.',
    },
    sectionKicker: 'Institutional Correspondence',
    sectionTitle: 'Corporate Inquiry',
    sectionIntro:
      'For banking counterparties, institutional partners, and formal corporate correspondence with OASIS FINTECH HOLDINGS LTD, contact our desk directly or submit an inquiry below.',
    officeHeading: 'Registered ADGM Office',
    entityName: 'OASIS FINTECH HOLDINGS LTD',
    legalForm: 'Private Company Limited By Shares',
    jurisdiction: 'Abu Dhabi Global Market (ADGM)',
    emailLabel: 'Official Corporate Email',
    emailValue: CORPORATE_EMAIL,
    sendDirectEmail: `Email ${CORPORATE_EMAIL}`,
    copyEmail: 'Copy Email',
    copiedEmailToast: `Copied to clipboard: ${CORPORATE_EMAIL}`,
    addressLabel: 'Registered Address',
    addressFull:
      'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Shams Abu Dhabi, Al Reem Island, Abu Dhabi, UAE',
    copyAddress: 'Copy Address',
    copiedAddressToast: 'Registered office address copied to clipboard',
    correspondenceNote: `All inquiries submitted through this portal are routed to ${CORPORATE_EMAIL} for review by the corporate treasury and governance desk in ADGM.`,
    form: {
      heading: 'Direct Inquiry Portal',
      entityLabel: 'Company / Entity Name',
      entityPlaceholder: 'e.g., Gulf Institutional Partners Ltd',
      emailLabel: 'Work Email',
      emailPlaceholder: 'treasury@organization.com',
      inquiryTypeLabel: 'Inquiry Classification',
      inquiryTypes: [
        { value: 'Lending as a Service', label: 'Lending as a Service' },
        { value: 'Credit Scoring Services', label: 'Credit Scoring Services' },
        { value: 'Treasury Planning & Operations', label: 'Treasury Planning & Operations' },
        { value: 'Cash & Liquidity Management', label: 'Cash & Liquidity Management' },
        {
          value: 'Holding Company & Corporate Affairs',
          label: 'Holding Company & Corporate Affairs',
        },
        {
          value: 'Banking & Institutional Counterparty',
          label: 'Banking & Institutional Counterparty',
        },
      ],
      messageLabel: 'Message',
      messagePlaceholder:
        'Provide brief context regarding your institutional inquiry or correspondence...',
      submitLabel: 'Send Inquiry',
      submittingLabel: 'Sending Inquiry...',
      errors: {
        entityRequired: 'Please enter your company or institution name.',
        emailInvalid: 'Please enter a valid corporate email address.',
        inquiryRequired: 'Please select an inquiry classification.',
        messageRequired: 'Please include a brief summary of your inquiry (minimum 12 characters).',
        submissionFailed:
          'We could not reach the submission gateway right now. You may send your inquiry directly via email below.',
      },
      fallbackMailtoLabel: `Open Direct Email to ${CORPORATE_EMAIL}`,
      confirmation: {
        title: 'Corporate Inquiry Dispatched',
        body: 'Your correspondence has been transmitted successfully for review by OASIS FINTECH HOLDINGS LTD.',
        sentToLabel: `Routed to ${CORPORATE_EMAIL}`,
        resetLabel: 'Submit Another Inquiry',
      },
    },
  },
  team: {
    meta: {
      title: 'Meet the Team | OASIS FINTECH HOLDINGS LTD',
      description:
        'The founders and management team of OASIS FINTECH HOLDINGS LTD: a proven team that built, scaled and exited consumer lending businesses across 12 markets.',
    },
    kicker: 'Leadership',
    title: 'Meet the Team',
    intro:
      'The founders and senior leadership behind OASIS FINTECH HOLDINGS LTD bring a record of building, scaling and exiting consumer lending businesses across Europe, the Middle East, Asia and Latin America.',
    imageAlt:
      'Twilight skyline of financial towers along the Al Reem Island waterfront in Abu Dhabi',
    portraitAlt: 'Portrait of',
    linkedinLabel: 'LinkedIn',
    emailLabel: 'Email',
  },
  cta: {
    kicker: 'Institutional Correspondence',
    title: 'Speak with our team',
    body: 'For banking counterparties, institutional partners and formal corporate correspondence, contact our desk in ADGM.',
    button: 'Corporate Inquiry',
  },
  footer: {
    entityName: 'OASIS FINTECH HOLDINGS LTD',
    summary:
      'A Private Company Limited By Shares established in Abu Dhabi Global Market (ADGM), dedicated to treasury planning and operations, cash and liquidity management, and holding company activities.',
    quickLinksHeading: 'Navigation',
    contactHeading: 'Direct Correspondence',
    jurisdictionHeading: 'Registered Office',
    jurisdictionText: 'Abu Dhabi Global Market (ADGM) · Private Company Limited By Shares',
    addressShort:
      'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Shams Abu Dhabi, Al Reem Island, Abu Dhabi, UAE',
    jurisdictionBadge: 'Abu Dhabi Global Market (ADGM) · Al Reem Island, Abu Dhabi',
    copyright: '© 2026 OASIS FINTECH HOLDINGS LTD. All rights reserved.',
  },
};
