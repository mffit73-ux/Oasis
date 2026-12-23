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
    secondaryCta: 'See What We Do',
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
  home: {
    services: {
      kicker: 'What We Do',
      title: 'We run lending from the first policy to the final settlement',
      intro:
        'Licensed banks and financial institutions work with us to offer credit without building a lending operation of their own.',
      linkLabel: 'See how it works',
      lendingTitle: 'Lending as a Service',
      lendingBody:
        'We set up the policies, assess every application, and look after each loan until it is settled.',
      scoringTitle: 'Credit Scoring Services',
      scoringBody:
        'Our decision engine assesses, prices and segments customers, as part of our lending service or on its own.',
    },
    activities: {
      kicker: 'Core Activities',
      title: 'The financial discipline behind the lending',
      intro:
        'Careful planning, well-managed liquidity and long-term ownership keep the company steady.',
      linkLabel: 'Explore our core activities',
    },
  },
  leadership: {
    kicker: 'Leadership',
    title: 'Led by people who have built lending businesses before',
    intro:
      'Our founders and senior leaders have started, grown and sold consumer lending businesses across Europe, the Middle East, Asia and Latin America.',
    linkLabel: 'Meet the team',
  },
  location: {
    kicker: 'Where We Are',
    title: 'Sky Tower, Al Reem Island',
    body: 'Our registered office is in Abu Dhabi Global Market, the international financial centre in the capital of the UAE.',
    mapLabel: 'Open in Google Maps',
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
      'We take care of lending for licensed banks and financial institutions. We set up the policies, make the credit decisions with our own engine, and manage every loan until it is settled.',
    lending: {
      title: 'Lending as a Service',
      intro:
        'A complete lending operation, run by us from the first policy to the final settlement. Our partners offer credit to their customers, and we do the work behind it.',
      stepsTitle: 'From policy to settlement',
      steps: [
        {
          title: 'We set up the policies',
          body: 'We write the credit, pricing and collections policies that the lending will run on, in line with the regulations our partner follows.',
        },
        {
          title: 'We design the product',
          body: 'We define the loan amounts, the terms and who can apply, so the product suits the customers it is made for.',
        },
        {
          title: 'We receive the applications',
          body: 'Customers apply through a digital channel that connects to our platform by API.',
        },
        {
          title: 'Our engine makes the decision',
          body: 'Our decision engine assesses each customer, places them in a segment, sets the price and limit, and returns a decision.',
        },
        {
          title: 'We manage the loan',
          body: 'Our licensed partner provides the financing, and we keep track of every repayment, reminder and change along the way.',
        },
        {
          title: 'We see it through to settlement',
          body: 'We follow up late payments fairly and stay with each loan until it is fully settled and closed.',
        },
      ],
      includedTitle: 'What is included',
      included: [
        {
          title: 'Policies',
          body: 'Credit, pricing and collections policies, written and kept up to date.',
        },
        {
          title: 'Platform',
          body: 'A lending platform that connects to your systems by API.',
        },
        {
          title: 'Decisions',
          body: 'Automated credit decisions, with the reasons recorded.',
        },
        {
          title: 'Servicing',
          body: 'Repayment schedules, reminders and account changes.',
        },
        {
          title: 'Collections',
          body: 'Follow-up on late payments, in line with the policy and the law.',
        },
        {
          title: 'Reporting',
          body: 'Regular reports on how the portfolio is performing.',
        },
      ],
    },
    engine: {
      title: 'The Oasis Decision Engine',
      intro:
        'Our proprietary, state-of-the-art engine brings risk assessment, affordability, segmentation, pricing and limits together in one automated process. Every application is held to the same standard, and every outcome can be explained.',
      inputsTitle: 'Information in',
      inputs: ['Customer data', 'Financial data', 'Credit data', 'Behavioural data'],
      coreLabel: 'Decision engine',
      outputsTitle: 'Decision out',
      outputs: ['Decision', 'Risk grade', 'Customer segment', 'Price', 'Credit limit'],
      stagesTitle: 'Inside the engine',
      stages: [
        {
          title: 'Screening',
          body: 'Confirms identity and eligibility, and checks for signs of fraud, before any credit assessment begins.',
        },
        {
          title: 'Risk assessment',
          body: 'Weighs a broad set of indicators across several dimensions of a customer’s profile, and brings them into one measure of credit risk.',
        },
        {
          title: 'Affordability',
          body: 'Tests whether the customer can carry the new repayments alongside existing commitments and living costs.',
        },
        {
          title: 'Segmentation and pricing',
          body: 'Places each customer in a risk segment and sets the price, within the limits of the policy and the regulations.',
        },
        {
          title: 'Limit management',
          body: 'Matches the credit limit to the customer’s risk and capacity, and reviews it as the relationship develops.',
        },
        {
          title: 'Performance feedback',
          body: 'Compares expected risk with actual repayments, so the model can be tested and recalibrated.',
        },
      ],
      principlesTitle: 'Built for control',
      principles: [
        {
          title: 'Consistent',
          body: 'The same rules apply to every application, with no manual shortcuts.',
        },
        {
          title: 'Explainable',
          body: 'Each decision can be traced back to the reasons behind it.',
        },
        {
          title: 'Adaptable',
          body: 'Calibrated to each market, product and partner policy.',
        },
        {
          title: 'Monitored',
          body: 'Results are tracked, and the model is reviewed on a regular schedule.',
        },
      ],
      note: 'Our scoring model is proprietary, so we do not publish its factors or weightings.',
    },
    scoring: {
      title: 'Credit Scoring Services',
      intro:
        'Already lending? You can use our scoring and decision engine with your own process, without handing over the rest.',
      items: [
        {
          title: 'Scorecard design',
          body: 'We build a scorecard around your product, your customers and your appetite for risk, with clear reasoning behind every score.',
        },
        {
          title: 'Data assessment',
          body: 'We bring data from several sources together into one reliable view of each applicant.',
        },
        {
          title: 'Integration',
          body: 'Your system sends us an application by API, and our engine returns the score and the decision.',
        },
        {
          title: 'Monitoring and tuning',
          body: 'We compare the scores with actual repayments and adjust the model as results come in.',
        },
      ],
    },
    roles: {
      title: 'Who does what',
      intro: 'The licensed institution and Oasis each have a clear role in every partnership.',
      partnerTitle: 'Our licensed partner',
      partner: [
        'Provides the financing to customers under its own licence',
        'Approves the policies before lending begins',
        'Carries out the regulated banking services',
      ],
      oasisTitle: 'Oasis',
      oasis: [
        'Sets up the credit, pricing and collections policies',
        'Assesses, prices and segments customers with its decision engine',
        'Manages each loan until settlement and reports on the portfolio',
      ],
      note: 'OASIS FINTECH HOLDINGS LTD is not a bank and does not take deposits. Regulated financial services are provided by our licensed partners.',
    },
    faq: {
      title: 'Common questions',
      items: [
        {
          title: 'Who can work with Oasis?',
          body: 'Banks and financial institutions that hold a licence to provide credit.',
        },
        {
          title: 'Can we use the credit scoring on its own?',
          body: 'Yes. The scoring model and decision engine can work with your own lending process, without the full lending service.',
        },
        {
          title: 'Who sets the credit policy?',
          body: 'We prepare the policies, and the licensed partner approves them before lending begins.',
        },
        {
          title: 'How does it connect to our systems?',
          body: 'Through an API. Your application sends us the details, and our platform returns the decision.',
        },
        {
          title: 'What happens when a customer pays late?',
          body: 'We remind the customer and follow up in line with the collections policy and the law, until the loan is settled.',
        },
        {
          title: 'Can I apply to Oasis for a loan?',
          body: 'No. Customers apply through our licensed partners, who provide the financing.',
        },
      ],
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
    flow: {
      title: 'How the three work together',
      intro: 'Each activity feeds the next, so funding is planned, available and accounted for.',
      steps: [
        {
          title: 'Plan',
          body: 'We forecast cash flows and obligations over several time horizons.',
        },
        {
          title: 'Fund',
          body: 'We match funding to those obligations and keep reserves in place.',
        },
        {
          title: 'Monitor',
          body: 'We watch cash positions and counterparty exposure across the group.',
        },
        {
          title: 'Report',
          body: 'We bring the results together at holding level and feed them into the next plan.',
        },
      ],
    },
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
    topics: {
      title: 'What you can ask us about',
      items: [
        {
          title: 'Lending as a service',
          body: 'Offering credit to your customers, with Oasis running the operation.',
        },
        {
          title: 'Credit scoring',
          body: 'Using our scoring model and decision engine with your own process.',
        },
        {
          title: 'Banking and treasury',
          body: 'Banking relationships, liquidity and institutional counterparties.',
        },
        {
          title: 'Corporate matters',
          body: 'Holding company, governance and formal correspondence.',
        },
      ],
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
