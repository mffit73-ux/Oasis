import { CORPORATE_EMAIL } from '../config/corporate';
import { TranslationContent } from './types';

export const en: TranslationContent = {
  meta: {
    title: 'OASIS FINTECH HOLDINGS LTD | Lending as a Service & Credit Scoring',
    description:
      'Oasis provides lending as a service and credit scoring to licensed banks and financial institutions. OASIS FINTECH HOLDINGS LTD is a private company in Abu Dhabi Global Market (ADGM).',
  },
  nav: {
    homeLabel: 'OASIS FINTECH HOLDINGS LTD Home',
    whatWeDo: 'What We Do',
    activities: 'Core Activities',
    governance: 'ADGM & Governance',
    team: 'Meet the Team',
    contact: 'Contact',
    cta: 'Talk to Us',
    langToggleAria: 'Switch language to Arabic',
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
  },
  hero: {
    kicker: 'Lending as a Service · Credit Scoring',
    headline: 'Lending and credit scoring for licensed institutions',
    subheadline:
      'Oasis sets up the policies, scores every applicant and manages each loan until it is settled, so banks and financial institutions can offer credit without building it all themselves.',
    primaryCta: 'Talk to Us',
    secondaryCta: 'See What We Do',
    directEmailLabel: 'Email',
    facts: [
      {
        label: 'Based in',
        value: 'Abu Dhabi Global Market (ADGM)',
      },
      {
        label: 'Company type',
        value: 'Private Company Limited By Shares',
      },
      {
        label: 'Registered office',
        value: 'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Al Reem Island',
      },
    ],
    imageAlt: 'Glass office towers beside the water at dusk',
  },
  home: {
    services: {
      kicker: 'What We Do',
      title: 'Lending, from the first policy to the final settlement',
      intro:
        'Licensed banks and financial institutions work with us to offer credit without building a lending operation of their own.',
      linkLabel: 'See how it works',
      lendingTitle: 'Lending as a Service',
      lendingBody:
        'We set up the policies, assess every application, finance loan amounts and look after each loan until it is settled.',
      scoringTitle: 'Credit Scoring Services',
      scoringBody:
        'Our decision engine assesses, prices and segments customers, as part of our lending service or on its own.',
    },
    activities: {
      kicker: 'Core Activities',
      title: 'Credit scoring, on a sound financial base',
      intro: 'We score and decide for lenders, and we run our own finances with the same care.',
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
        'Oasis provides lending as a service and credit scoring to licensed banks and financial institutions, from credit policy to final settlement.',
    },
    kicker: 'Our Services',
    title: 'What We Do',
    intro:
      'We take care of lending for licensed banks and financial institutions. We set up the policies, make the credit decisions with our own engine, finance loan amounts ourselves, and manage every loan until it is settled.',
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
          title: 'We fund and manage the loan',
          body: 'We finance loan amounts ourselves as well as working with partner funds, and we keep track of every repayment, reminder and change along the way.',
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
        'Offers the loans to customers under its own licence',
        'Approves the policies before lending begins',
        'Carries out the regulated banking services',
      ],
      oasisTitle: 'Oasis',
      oasis: [
        'Sets up the credit, pricing and collections policies',
        'Finances loan amounts itself, alongside the partner’s own funds',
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
          title: 'Who funds the loans?',
          body: 'Oasis finances loan amounts itself, and a licensed partner can use its own funds too. Customers always deal with the licensed partner.',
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
          body: 'No. Customers apply through our licensed partners, who offer the loans under their own licence.',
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
        'The core activities of OASIS FINTECH HOLDINGS LTD and its group: credit scoring and decisioning, treasury planning, cash and liquidity management, and holding company activities.',
    },
    sectionKicker: 'Business Activities',
    sectionTitle: 'Core Activities',
    sectionIntro:
      'Credit scoring is at the centre of our work with lenders. Treasury planning, liquidity management and long-term ownership give that work a sound financial base.',
    items: [
      {
        index: '01',
        id: 'scoring',
        title: 'Credit Scoring and Decisioning',
        subtitle: 'Scorecards · Decisions · Monitoring',
        summary:
          'We build and run the scoring models and decision engine that lenders use to assess, price and segment their customers.',
        description:
          'Our scoring works inside our lending service, or on its own with a lender’s existing process. Each model is calibrated to the market, the product and the lender’s own policy.',
        capabilities: [
          'Scorecards designed around the product and its customers',
          'Automated decisions, with the reasons recorded',
          'Regular checks of the scores against actual repayments',
        ],
        imageAlt: 'Steel and glass office tower seen from below at sunset',
      },
      {
        index: '02',
        id: 'planning',
        title: 'Treasury Planning and Operations',
        subtitle: 'Forecasting · Funding · Controls',
        summary: 'We plan ahead, so that funding is in place before it is needed.',
        description:
          'We forecast cash flows over the medium and long term, match funding to what the group has to pay, and run daily treasury operations under written procedures.',
        capabilities: [
          'Cash flow and payment forecasts',
          'Oversight of payments and settlements',
          'Funding planned across the group’s companies',
        ],
        imageAlt: 'City skyline around a bay at night',
      },
      {
        index: '03',
        id: 'liquidity',
        title: 'Treasury Cash and Liquidity Management',
        subtitle: 'Cash · Reserves · Exposure',
        summary: 'We keep enough cash available to meet every commitment on time.',
        description:
          'We follow cash positions across the group, hold reserves, and limit how much we place with any one bank or counterparty.',
        capabilities: [
          'One view of cash across the group',
          'Reserves and working capital kept under review',
          'Limits on exposure to each counterparty',
        ],
        imageAlt: 'Glass office towers beside the water at dusk',
      },
      {
        index: '04',
        id: 'holding',
        title: 'Activities of Holding Companies',
        subtitle: 'Ownership · Capital · Oversight',
        summary: 'We own and oversee businesses for the long term.',
        description:
          'OASIS FINTECH HOLDINGS LTD holds the group’s investments, decides where capital goes, and sets the reporting standards its companies follow.',
        capabilities: [
          'Long-term investment and ownership',
          'Oversight of group companies',
          'Shared reporting standards',
        ],
        imageAlt: 'Bright stone lobby of an office building with a curved staircase',
      },
    ],
    flow: {
      title: 'How we manage our finances',
      intro: 'Treasury, liquidity and ownership work as one cycle that supports the lending.',
      steps: [
        {
          title: 'Plan',
          body: 'We forecast the cash that will come in and go out.',
        },
        {
          title: 'Fund',
          body: 'We match funding to those needs and keep reserves in place.',
        },
        {
          title: 'Monitor',
          body: 'We watch cash and exposure across the group.',
        },
        {
          title: 'Report',
          body: 'We review the results and use them in the next plan.',
        },
      ],
    },
  },
  adgm: {
    meta: {
      title: 'ADGM & Governance | OASIS FINTECH HOLDINGS LTD',
      description:
        'Where OASIS FINTECH HOLDINGS LTD is registered in Abu Dhabi Global Market (ADGM), and how it governs credit decisions, risk and capital.',
    },
    sectionKicker: 'ADGM & Governance',
    sectionTitle: 'Based in Abu Dhabi Global Market',
    sectionIntro:
      'OASIS FINTECH HOLDINGS LTD is registered in ADGM, the international financial centre in Abu Dhabi. Clear rules guide how we make credit decisions, manage risk and look after capital.',
    imageAlt: 'City skyline around a bay at night',
    imageCaption: 'Sky Tower, Al Reem Island · Abu Dhabi Global Market (ADGM)',
    entityCardTitle: 'Company Details',
    entityRows: [
      {
        label: 'Legal name',
        value: 'OASIS FINTECH HOLDINGS LTD',
      },
      {
        label: 'Company type',
        value: 'Private Company Limited By Shares',
      },
      {
        label: 'Jurisdiction',
        value: 'Abu Dhabi Global Market (ADGM)',
      },
      {
        label: 'Registered office',
        value:
          'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Shams Abu Dhabi, Al Reem Island, Abu Dhabi, UAE',
      },
      {
        label: 'Email',
        value: CORPORATE_EMAIL,
      },
    ],
    disciplinesTitle: 'How we run the company',
    disciplines: [
      {
        id: 'credit',
        index: '01',
        title: 'Credit decisions',
        summary:
          'Our credit scoring follows written policies that the licensed partner approves, and it treats every application the same way.',
        points: [
          'The reasons behind each decision are recorded',
          'Scoring results are compared with actual repayments',
        ],
      },
      {
        id: 'governance',
        index: '02',
        title: 'Governance and controls',
        summary:
          'Responsibilities are clearly separated, and approval limits are set out in writing, in line with ADGM company requirements.',
        points: [
          'Transactions get a second review before they go ahead',
          'Company records and filings are kept up to date',
        ],
      },
      {
        id: 'risk',
        index: '03',
        title: 'Financial risk',
        summary:
          'We keep cash in reserve, avoid relying too much on any one counterparty, and review our exposure regularly.',
        points: [
          'Counterparties are checked before we work with them',
          'Reserves are tested against difficult conditions',
        ],
      },
      {
        id: 'efficiency',
        index: '04',
        title: 'Use of capital',
        summary: 'We put capital to work where it is needed, and keep enough aside to stay safe.',
        points: [
          'One view of cash across the group',
          'Long-term capital and short-term cash planned together',
        ],
      },
    ],
  },
  contact: {
    meta: {
      title: 'Contact | OASIS FINTECH HOLDINGS LTD',
      description:
        'Contact Oasis about lending as a service, credit scoring or corporate matters, at Sky Tower, Al Reem Island, Abu Dhabi.',
    },
    sectionKicker: 'Contact',
    sectionTitle: 'Talk to Us',
    sectionIntro:
      'Ask us about lending as a service, credit scoring or anything else to do with Oasis. Send the form below, or write to us by email.',
    officeHeading: 'Our Office',
    entityName: 'OASIS FINTECH HOLDINGS LTD',
    legalForm: 'Private Company Limited By Shares',
    jurisdiction: 'Abu Dhabi Global Market (ADGM)',
    emailLabel: 'Email',
    emailValue: CORPORATE_EMAIL,
    sendDirectEmail: `Email ${CORPORATE_EMAIL}`,
    copyEmail: 'Copy Email',
    copiedEmailToast: `Email copied: ${CORPORATE_EMAIL}`,
    addressLabel: 'Registered office',
    addressFull:
      'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Shams Abu Dhabi, Al Reem Island, Abu Dhabi, UAE',
    copyAddress: 'Copy Address',
    copiedAddressToast: 'Address copied',
    correspondenceNote: `Messages sent with this form go to our team at ${CORPORATE_EMAIL}.`,
    form: {
      heading: 'Send us a message',
      entityLabel: 'Company name',
      entityPlaceholder: 'Your company',
      emailLabel: 'Work email',
      emailPlaceholder: 'name@company.com',
      inquiryTypeLabel: 'What is it about?',
      inquiryTypes: [
        { value: 'Lending as a Service', label: 'Lending as a service' },
        { value: 'Credit Scoring', label: 'Credit scoring' },
        { value: 'Banking and Treasury', label: 'Banking and treasury' },
        { value: 'Corporate Matters', label: 'Corporate matters' },
        { value: 'Something Else', label: 'Something else' },
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us what you need and how we can help.',
      submitLabel: 'Send Message',
      submittingLabel: 'Sending...',
      errors: {
        entityRequired: 'Please enter your company name.',
        emailInvalid: 'Please enter a valid email address.',
        inquiryRequired: 'Please choose a subject.',
        messageRequired: 'Please write a short message (at least 12 characters).',
        submissionFailed:
          'Your message could not be sent. Please try again, or email us using the link below.',
      },
      fallbackMailtoLabel: `Email ${CORPORATE_EMAIL}`,
      confirmation: {
        title: 'Message sent',
        body: 'Thank you. Our team will read your message and reply by email.',
        sentToLabel: `Sent to ${CORPORATE_EMAIL}`,
        resetLabel: 'Send Another Message',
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
          body: 'Banking relationships, funding and liquidity.',
        },
        {
          title: 'Corporate matters',
          body: 'Ownership, governance and formal letters.',
        },
      ],
    },
  },
  team: {
    meta: {
      title: 'Meet the Team | OASIS FINTECH HOLDINGS LTD',
      description:
        'The founders and management team of OASIS FINTECH HOLDINGS LTD: people who have built, grown and sold consumer lending businesses across 12 markets.',
    },
    kicker: 'Leadership',
    title: 'Meet the Team',
    intro:
      'Our founders and senior leaders have built, grown and sold consumer lending businesses across Europe, the Middle East, Asia and Latin America. That experience shapes how we lend and how we score.',
    imageAlt: 'City skyline around a bay at night',
    portraitAlt: 'Portrait of',
    linkedinLabel: 'LinkedIn',
    emailLabel: 'Email',
  },
  cta: {
    kicker: 'Contact',
    title: 'Talk to our team',
    body: 'Tell us about your lending plans, or ask how our credit scoring could work with your own process.',
    button: 'Talk to Us',
  },
  footer: {
    entityName: 'OASIS FINTECH HOLDINGS LTD',
    summary:
      'Lending as a service and credit scoring for licensed banks and financial institutions, supported by treasury management and long-term ownership.',
    quickLinksHeading: 'Pages',
    contactHeading: 'Contact',
    jurisdictionHeading: 'Registered Office',
    jurisdictionText: 'Abu Dhabi Global Market (ADGM) · Private Company Limited By Shares',
    addressShort:
      'Unit 2902, D03 & D04, 29th Floor, Sky Tower, Shams Abu Dhabi, Al Reem Island, Abu Dhabi, UAE',
    jurisdictionBadge: 'Abu Dhabi Global Market (ADGM) · Al Reem Island, Abu Dhabi',
    copyright: '© 2026 OASIS FINTECH HOLDINGS LTD. All rights reserved.',
  },
};
