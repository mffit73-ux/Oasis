import { CORPORATE_EMAIL } from '../config/corporate';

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

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    homeLabel: string;
    activities: string;
    adgm: string;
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
  pillars: {
    sectionKicker: string;
    sectionTitle: string;
    sectionIntro: string;
    items: PillarContent[];
  };
  adgm: {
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
  };
  team: {
    meta: {
      title: string;
      description: string;
    };
    kicker: string;
    title: string;
    intro: string;
    imageAlt: string;
    portraitAlt: string;
    linkedinLabel: string;
    emailLabel: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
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

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    meta: {
      title: 'OASIS FINTECH HOLDINGS LTD | ADGM Treasury & Holding Operations',
      description:
        'OASIS FINTECH HOLDINGS LTD — A Private Company Limited By Shares established in Abu Dhabi Global Market (ADGM), dedicated to treasury planning and operations, cash and liquidity management, and holding company activities.',
    },
    nav: {
      homeLabel: 'OASIS FINTECH HOLDINGS LTD Home',
      activities: 'Core Activities',
      adgm: 'ADGM Presence',
      governance: 'Governance',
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
    pillars: {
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
          imageAlt:
            'Minimalist executive boardroom and travertine corridor inside a financial tower',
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
      ctaKicker: 'Institutional Correspondence',
      ctaTitle: 'Speak with our team',
      ctaBody:
        'For banking counterparties, institutional partners and formal corporate correspondence, contact our desk in ADGM.',
      ctaButton: 'Corporate Inquiry',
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
  },
  ar: {
    meta: {
      title: 'أويسيس فينتك هولدينجز ليمتد | عمليات الخزينة والشركات القابضة في سوق أبوظبي العالمي',
      description:
        'أويسيس فينتك هولدينجز ليمتد — شركة خاصة محدودة بالأسهم مؤسسة في سوق أبوظبي العالمي (ADGM)، متخصصة في التخطيط وعمليات الخزينة، وإدارة النقد والسيولة للخزينة، وأنشطة الشركات القابضة.',
    },
    nav: {
      homeLabel: 'الصفحة الرئيسية لشركة أويسيس فينتك هولدينجز ليمتد',
      activities: 'الأنشطة الأساسية',
      adgm: 'التواجد في ADGM',
      governance: 'الحوكمة',
      team: 'فريق العمل',
      contact: 'التواصل',
      cta: 'استفسار مؤسسي',
      langToggleAria: 'تبديل اللغة إلى الإنجليزية',
      menuOpenAria: 'فتح قائمة التنقل',
      menuCloseAria: 'إغلاق قائمة التنقل',
    },
    hero: {
      kicker: 'سوق أبوظبي العالمي (ADGM) · شركة خاصة محدودة بالأسهم',
      headline: 'الريادة المؤسسية في الخزينة وإدارة الشركات القابضة',
      subheadline:
        'ترسخ أويسيس فينتك هولدينجز ليمتد منظومة متكاملة للتخطيط وعمليات الخزينة، وإدارة النقد والسيولة بدقة مؤسسية، ومزاولة أنشطة الشركات القابضة انطلاقاً من سكاي تاور في جزيرة الريم، أبوظبي.',
      primaryCta: 'استفسار مؤسسي',
      secondaryCta: 'استعراض الأنشطة الأساسية',
      directEmailLabel: 'البريد الرسمي',
      facts: [
        {
          label: 'الاختصاص التنظيمي',
          value: 'سوق أبوظبي العالمي (ADGM)',
        },
        {
          label: 'الشكل القانوني',
          value: 'شركة خاصة محدودة بالأسهم',
        },
        {
          label: 'المقر المسجل',
          value: 'الوحدة 2902، D03 و D04، الطابق 29، سكاي تاور، جزيرة الريم',
        },
      ],
      imageAlt: 'أبراج مالية زجاجية حديثة على الواجهة البحرية في جزيرة الريم بأبوظبي وقت الغسق',
    },
    pillars: {
      sectionKicker: 'الأنشطة المرخصة',
      sectionTitle: 'ثلاث ركائز مترابطة للانضباط المالي والمؤسسي',
      sectionIntro:
        'تُدار كافة العمليات في أويسيس فينتك هولدينجز ليمتد ضمن إطار مؤسسي متكامل يرتكز على ثلاثة أنشطة رئيسية مرخصة في سوق أبوظبي العالمي.',
      items: [
        {
          index: '01',
          id: 'planning',
          title: 'التخطيط وعمليات الخزينة',
          subtitle: 'التنبؤ المالي · الضوابط الرقابية · هيكلة التسويات',
          summary:
            'تخطيط مالي استشرافي وتنفيذ تشغيلي منضبط مع ضوابط خزينة مهيكلة تضمن استمرارية الالتزامات المؤسسية.',
          description:
            'نعتمد أطراً دقيقة للتخطيط المالي متوسط وطويل الأجل للخزينة، مع مواءمة جداول التمويل ومطابقة الالتزامات والإشراف التشغيلي وفق أعلى معايير الحوكمة والرقابة الداخلية.',
          capabilities: [
            'التنبؤ الهيكلي بالتدفقات النقدية والالتزامات متعددة الآجال',
            'إجراءات تشغيلية مركزية للخزينة والإشراف على عمليات التسوية',
            'مواءمة التمويل بين الكيانات وضبط المخاطر التشغيلية',
          ],
          imageAlt: 'قاعة اجتماعات تنفيذية وممر من الحجر الطبيعي داخل برج مالي حديث',
          imageCaption: '01 — التخطيط وعمليات الخزينة المهيكلة',
        },
        {
          index: '02',
          id: 'liquidity',
          title: 'إدارة النقد والسيولة للخزينة',
          subtitle: 'الاحتياطيات النقدية · السيولة · انضباط الأطراف المقابلة',
          summary:
            'إشراف فاعل على الاحتياطيات النقدية، ومستويات السيولة، وتوظيف رأس المال العامل للحفاظ على المتانة المالية عبر مختلف الدورات.',
          description:
            'تمثل مرونة السيولة جوهر فلسفتنا لإدارة الميزانية العمومية، حيث تركز ممارسات إدارة النقد لدينا على وضوح الاحتياطيات وكفاءة التوظيف وحدود التعرض للأطراف المقابلة.',
          capabilities: [
            'مراقبة موحدة للأرصدة النقدية وكفاية الاحتياطيات',
            'تخصيص منضبط لرأس المال العامل وتصنيف شرائح السيولة',
            'إدارة حصيفة لحدود الأطراف المقابلة ومواءمة آجال الاستحقاق',
          ],
          imageAlt: 'واجهة هندسية دقيقة من الزجاج الداكن والفولاذ لناطحة سحاب مالية عند الغروب',
          imageCaption: '02 — إدارة النقد والسيولة للخزينة',
        },
        {
          index: '03',
          id: 'holding',
          title: 'أنشطة الشركات القابضة',
          subtitle: 'حوكمة الملكية · هيكلة رأس المال · الاستدامة المؤسسية',
          summary:
            'إدارة مؤسسية طويلة الأمد للملكية، وهيكلة رأس المال، والمواءمة الاستراتيجية عبر المساهمات والشركات التابعة.',
          description:
            'بصفتها شركة خاصة محدودة بالأسهم في سوق أبوظبي العالمي، تعمل أويسيس فينتك هولدينجز ليمتد كمنصة قابضة مؤسسية تركز على متانة المركز المالي وحوكمة الكيانات التابعة.',
          capabilities: [
            'تخصيص رأس المال طويل الأجل وحوكمة هيكل الملكية',
            'الإشراف المنسق على الكيانات التابعة وتوحيد معايير التقارير المؤسسية',
            'تعزيز متانة المركز المالي والاستدامة الهيكلية للمجموعة',
          ],
          imageAlt: 'بهو مقر مالي مؤسسي من الحجر الجيري والرخام الداكن بإضاءة طبيعية هادئة',
          imageCaption: '03 — أنشطة الشركات القابضة المؤسسية',
        },
      ],
    },
    adgm: {
      sectionKicker: 'التواجد في سوق أبوظبي العالمي والانضباط التشغيلي',
      sectionTitle: 'ارتكاز مؤسسي في سوق أبوظبي العالمي',
      sectionIntro:
        'انطلاقاً من سكاي تاور في شمس أبوظبي بجزيرة الريم، تجمع أويسيس فينتك هولدينجز ليمتد بين وضوح الأطر القانونية المعتمدة والانضباط المؤسسي في إدارة الخزينة والأعمال القابضة.',
      imageAlt: 'مشهد معماري واسع لأبراج المال الزجاجية الحديثة على واجهة جزيرة الريم في أبوظبي ليلاً',
      imageCaption: 'المركز المالي بجزيرة الريم · سوق أبوظبي العالمي (ADGM)',
      entityCardTitle: 'الملف المؤسسي والمقر المسجل',
      entityRows: [
        {
          label: 'الاسم القانوني للكيان',
          value: 'أويسيس فينتك هولدينجز ليمتد (OASIS FINTECH HOLDINGS LTD)',
        },
        {
          label: 'التصنيف القانوني',
          value: 'شركة خاصة محدودة بالأسهم',
        },
        {
          label: 'الاختصاص التنظيمي',
          value: 'سوق أبوظبي العالمي (ADGM)',
        },
        {
          label: 'العنوان المسجل',
          value:
            'الوحدة 2902، D03 و D04، الطابق التاسع والعشرون، سكاي تاور، شمس أبوظبي، جزيرة الريم، أبوظبي، الإمارات العربية المتحدة',
        },
        {
          label: 'البريد الإلكتروني الرسمي',
          value: CORPORATE_EMAIL,
        },
      ],
      disciplinesTitle: 'مبادئ الانضباط المؤسسي',
      disciplines: [
        {
          id: 'governance',
          index: '01',
          title: 'حوكمة مؤسسية مهيكلة',
          summary:
            'فصل واضح بين مهام الرقابة على الخزينة وصلاحيات الاعتماد والمساءلة على مستوى الشركة القابضة بما يتسق مع معايير سوق أبوظبي العالمي.',
          points: [
            'مصفوفات رقابة داخلية موثقة وآليات اعتماد ثنائية للتنفيذ',
            'توثيق مؤسسي شفاف والتزام كامل بالمتطلبات التنظيمية',
          ],
        },
        {
          id: 'risk',
          index: '02',
          title: 'انضباط المخاطر والأطراف المقابلة',
          summary:
            'إدارة متحفظة لهوامش السيولة وحدود التركز مع تقييم مستمر للتعرضات النقدية والالتزامات التشغيلية.',
          points: [
            'تقييم حصيف للأطراف المقابلة ومراقبة هياكل الاستحقاق',
            'احتياطيات سيولة مختبرة لضمان الجاهزية التشغيلية المستمرة',
          ],
        },
        {
          id: 'efficiency',
          index: '03',
          title: 'كفاءة توظيف رأس المال',
          summary:
            'تنسيق توظيف رأس المال القابض والسيولة الموحدة للخزينة للحد من الأرصدة غير المستغلة مع صون هوامش الأمان الأساسية.',
          points: [
            'رؤية مركزية موحدة لمراكز النقد والسيولة عبر المجموعة',
            'مواءمة منضبطة بين رأس المال طويل الأجل والسيولة قصيرة الأجل',
          ],
        },
      ],
    },
    contact: {
      sectionKicker: 'المراسلات المؤسسية',
      sectionTitle: 'استفسار مؤسسي',
      sectionIntro:
        'للمصارف والمؤسسات النظيرة والشركاء المؤسسيين والمراسلات الرسمية مع أويسيس فينتك هولدينجز ليمتد، يمكنكم التواصل مباشرة عبر بريدنا الرسمي أو إرسال استفساركم أدناه.',
      officeHeading: 'المكتب المسجل في سوق أبوظبي العالمي',
      entityName: 'أويسيس فينتك هولدينجز ليمتد',
      legalForm: 'شركة خاصة محدودة بالأسهم',
      jurisdiction: 'سوق أبوظبي العالمي (ADGM)',
      emailLabel: 'البريد الإلكتروني المؤسسي الرسمي',
      emailValue: CORPORATE_EMAIL,
      sendDirectEmail: `مراسلة ${CORPORATE_EMAIL}`,
      copyEmail: 'نسخ البريد الإلكتروني',
      copiedEmailToast: `تم نسخ البريد الإلكتروني: ${CORPORATE_EMAIL}`,
      addressLabel: 'العنوان المسجل',
      addressFull:
        'الوحدة 2902، D03 و D04، الطابق التاسع والعشرون، سكاي تاور، شمس أبوظبي، جزيرة الريم، أبوظبي، الإمارات العربية المتحدة',
      copyAddress: 'نسخ العنوان',
      copiedAddressToast: 'تم نسخ عنوان المكتب المسجل بنجاح',
      correspondenceNote: `تُوجّه كافة الاستفسارات الواردة عبر هذه البوابة مباشرة إلى ${CORPORATE_EMAIL} للمراجعة من قبل مكتب الخزينة والحوكمة المؤسسية في سوق أبوظبي العالمي.`,
      form: {
        heading: 'بوابة الاستفسارات المباشرة',
        entityLabel: 'اسم الشركة / الجهة المؤسسية',
        entityPlaceholder: 'مثال: شركة الخليج للاستثمار المؤسسي',
        emailLabel: 'البريد الإلكتروني الرسمي',
        emailPlaceholder: 'treasury@organization.com',
        inquiryTypeLabel: 'تصنيف الاستفسار',
        inquiryTypes: [
          { value: 'Treasury Planning & Operations', label: 'التخطيط وعمليات الخزينة' },
          { value: 'Cash & Liquidity Management', label: 'إدارة النقد والسيولة للخزينة' },
          {
            value: 'Holding Company & Corporate Affairs',
            label: 'الشركات القابضة والشؤون المؤسسية',
          },
          {
            value: 'Banking & Institutional Counterparty',
            label: 'المعاملات المصرفية والأطراف المقابلة',
          },
        ],
        messageLabel: 'نص الرسالة',
        messagePlaceholder: 'يرجى تقديم موجز واضح حول طبيعة الاستفسار أو المراسلة المؤسسية...',
        submitLabel: 'إرسال الاستفسار المؤسسي',
        submittingLabel: 'جارٍ إرسال الاستفسار...',
        errors: {
          entityRequired: 'يرجى إدخال اسم الشركة أو الجهة المؤسسية.',
          emailInvalid: 'يرجى إدخال بريد إلكتروني رسمي صحيح.',
          inquiryRequired: 'يرجى اختيار تصنيف الاستفسار.',
          messageRequired: 'يرجى كتابة موجز للاستفسار (12 حرفاً على الأقل).',
          submissionFailed:
            'تعذر الاتصال ببوابة الإرسال حالياً. يمكنكم إرسال استفساركم مباشرة عبر البريد الإلكتروني أدناه.',
        },
        fallbackMailtoLabel: `فتح رسالة مباشرة إلى ${CORPORATE_EMAIL}`,
        confirmation: {
          title: 'تم إرسال الاستفسار المؤسسي',
          body: 'تم تسليم مراسلتكم بنجاح وإحالتها للمراجعة من قبل أويسيس فينتك هولدينجز ليمتد.',
          sentToLabel: `تم التوجيه إلى ${CORPORATE_EMAIL}`,
          resetLabel: 'إرسال استفسار آخر',
        },
      },
    },
    team: {
      meta: {
        title: 'فريق العمل | أويسيس فينتك هولدينجز ليمتد',
        description:
          'المؤسسون وفريق الإدارة في أويسيس فينتك هولدينجز ليمتد: فريق أثبت كفاءته في تأسيس شركات الإقراض الاستهلاكي وتوسيعها والتخارج منها في 12 سوقاً.',
      },
      kicker: 'القيادة',
      title: 'تعرّف على فريق العمل',
      intro:
        'يمتلك مؤسسو أويسيس فينتك هولدينجز ليمتد وقيادتها العليا سجلاً حافلاً في تأسيس شركات الإقراض الاستهلاكي وتوسيعها والتخارج منها في أوروبا والشرق الأوسط وآسيا وأمريكا اللاتينية.',
      imageAlt: 'أفق الأبراج المالية على الواجهة البحرية لجزيرة الريم في أبوظبي وقت الغسق',
      portraitAlt: 'صورة',
      linkedinLabel: 'لينكدإن',
      emailLabel: 'البريد الإلكتروني',
      ctaKicker: 'المراسلات المؤسسية',
      ctaTitle: 'تواصل مع فريقنا',
      ctaBody:
        'للمصارف والمؤسسات النظيرة والشركاء المؤسسيين والمراسلات الرسمية، يرجى التواصل مع مكتبنا في سوق أبوظبي العالمي.',
      ctaButton: 'استفسار مؤسسي',
    },
    footer: {
      entityName: 'أويسيس فينتك هولدينجز ليمتد',
      summary:
        'شركة خاصة محدودة بالأسهم مؤسسة في سوق أبوظبي العالمي (ADGM)، متخصصة في التخطيط وعمليات الخزينة، وإدارة النقد والسيولة للخزينة، وأنشطة الشركات القابضة.',
      quickLinksHeading: 'الروابط السريعة',
      contactHeading: 'المراسلات المباشرة',
      jurisdictionHeading: 'المقر المسجل',
      jurisdictionText: 'سوق أبوظبي العالمي (ADGM) · شركة خاصة محدودة بالأسهم',
      addressShort:
        'الوحدة 2902، D03 و D04، الطابق 29، سكاي تاور، شمس أبوظبي، جزيرة الريم، أبوظبي، الإمارات',
      jurisdictionBadge: 'سوق أبوظبي العالمي (ADGM) · جزيرة الريم، أبوظبي',
      copyright: '© 2026 أويسيس فينتك هولدينجز ليمتد. جميع الحقوق محفوظة.',
    },
  },
};
