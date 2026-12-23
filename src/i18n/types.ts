export type Language = 'en' | 'ar';

export interface PillarContent {
  index: string;
  id: 'planning' | 'liquidity' | 'holding';
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  imageAlt: string;
  imageCaption: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface ServiceItem {
  title: string;
  body: string;
}

export interface TranslationContent {
  meta: PageMeta;
  nav: {
    homeLabel: string;
    whatWeDo: string;
    activities: string;
    governance: string;
    team: string;
    contact: string;
    cta: string;
    langToggleAria: string;
    menuOpenAria: string;
    menuCloseAria: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    directEmailLabel: string;
    facts: {
      label: string;
      value: string;
    }[];
    imageAlt: string;
  };
  home: {
    services: {
      kicker: string;
      title: string;
      intro: string;
      linkLabel: string;
      lendingTitle: string;
      lendingBody: string;
      scoringTitle: string;
      scoringBody: string;
    };
    activities: {
      kicker: string;
      title: string;
      intro: string;
      linkLabel: string;
    };
  };
  leadership: {
    kicker: string;
    title: string;
    intro: string;
    linkLabel: string;
  };
  location: {
    kicker: string;
    title: string;
    body: string;
    mapLabel: string;
  };
  whatWeDo: {
    meta: PageMeta;
    kicker: string;
    title: string;
    intro: string;
    lending: {
      title: string;
      intro: string;
      stepsTitle: string;
      steps: ServiceItem[];
      includedTitle: string;
      included: ServiceItem[];
    };
    engine: {
      title: string;
      intro: string;
      inputsTitle: string;
      inputs: string[];
      coreLabel: string;
      outputsTitle: string;
      outputs: string[];
      stagesTitle: string;
      stages: ServiceItem[];
      principlesTitle: string;
      principles: ServiceItem[];
      note: string;
    };
    scoring: {
      title: string;
      intro: string;
      items: ServiceItem[];
    };
    roles: {
      title: string;
      intro: string;
      partnerTitle: string;
      partner: string[];
      oasisTitle: string;
      oasis: string[];
      note: string;
    };
    faq: {
      title: string;
      items: ServiceItem[];
    };
    ctaTitle: string;
    ctaBody: string;
  };
  pillars: {
    meta: PageMeta;
    sectionKicker: string;
    sectionTitle: string;
    sectionIntro: string;
    items: PillarContent[];
    flow: {
      title: string;
      intro: string;
      steps: ServiceItem[];
    };
  };
  adgm: {
    meta: PageMeta;
    sectionKicker: string;
    sectionTitle: string;
    sectionIntro: string;
    imageAlt: string;
    imageCaption: string;
    entityCardTitle: string;
    entityRows: {
      label: string;
      value: string;
    }[];
    disciplinesTitle: string;
    disciplines: {
      id: string;
      index: string;
      title: string;
      summary: string;
      points: string[];
    }[];
  };
  contact: {
    meta: PageMeta;
    sectionKicker: string;
    sectionTitle: string;
    sectionIntro: string;
    officeHeading: string;
    entityName: string;
    legalForm: string;
    jurisdiction: string;
    emailLabel: string;
    emailValue: string;
    sendDirectEmail: string;
    copyEmail: string;
    copiedEmailToast: string;
    addressLabel: string;
    addressFull: string;
    copyAddress: string;
    copiedAddressToast: string;
    correspondenceNote: string;
    form: {
      heading: string;
      entityLabel: string;
      entityPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      inquiryTypeLabel: string;
      inquiryTypes: {
        value: string;
        label: string;
      }[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      errors: {
        entityRequired: string;
        emailInvalid: string;
        inquiryRequired: string;
        messageRequired: string;
        submissionFailed: string;
      };
      fallbackMailtoLabel: string;
      confirmation: {
        title: string;
        body: string;
        sentToLabel: string;
        resetLabel: string;
      };
    };
    topics: {
      title: string;
      items: ServiceItem[];
    };
  };
  team: {
    meta: PageMeta;
    kicker: string;
    title: string;
    intro: string;
    imageAlt: string;
    portraitAlt: string;
    linkedinLabel: string;
    emailLabel: string;
  };
  cta: {
    kicker: string;
    title: string;
    body: string;
    button: string;
  };
  footer: {
    entityName: string;
    summary: string;
    quickLinksHeading: string;
    contactHeading: string;
    jurisdictionHeading: string;
    jurisdictionText: string;
    addressShort: string;
    jurisdictionBadge: string;
    copyright: string;
  };
}
