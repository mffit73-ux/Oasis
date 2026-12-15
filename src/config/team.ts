/**
 * Meet the Team: page content
 * ---------------------------
 * This is the only file you need to edit to update the team page.
 *
 * For each person:
 *   - initials : two letters shown in the portrait circle if there is no photo.
 *   - photo    : optional. Put the image in  public/assets/team/  and reference it
 *                as  '/assets/team/file-name.jpg'. Square photos of at least
 *                400 × 400 px look sharpest.
 *   - linkedin : optional full profile URL. Leave it out to hide the link.
 *   - email    : optional. Leave it out to hide the link.
 *   - en / ar  : name, role and (optional) biography in English and Arabic.
 *
 * To add a person, copy one { ... } block inside a members list.
 * To remove a person, delete their block.
 */

export interface TeamMemberText {
  name: string;
  role: string;
  bio?: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  photo?: string;
  linkedin?: string;
  email?: string;
  en: TeamMemberText;
  ar: TeamMemberText;
}

export interface TeamGroupText {
  title: string;
  intro: string;
}

export interface TeamGroup {
  id: string;
  en: TeamGroupText;
  ar: TeamGroupText;
  members: TeamMember[];
}

export interface TrackRecordStat {
  value: string;
  en: string;
  ar: string;
}

/* ---------------------------------------------------------------- Founders */

export const FOUNDERS: TeamGroup = {
  id: 'founders',
  en: {
    title: 'Founders',
    intro: 'A proven team that built and exited pan-European consumer lending businesses.',
  },
  ar: {
    title: 'المؤسسون',
    intro:
      'فريق أثبت كفاءته في تأسيس شركات إقراض استهلاكي على مستوى أوروبا وتطويرها ثم التخارج منها بنجاح.',
  },
  members: [
    {
      id: 'davis-barons',
      initials: 'DB',
      photo: '/assets/team/davis-barons.jpg',
      en: { name: 'Davis Barons', role: 'Co-Founder' },
      ar: { name: 'دافيس بارونس', role: 'شريك مؤسس' },
    },
    {
      id: 'matiss-ansviesulis',
      initials: 'MA',
      photo: '/assets/team/matiss-ansviesulis.jpg',
      en: { name: 'Matiss Ansviesulis', role: 'Co-Founder' },
      ar: { name: 'ماتيس أنسفيسوليس', role: 'شريك مؤسس' },
    },
  ],
};

/* ---------------------------------------------------- Founders' track record */

export const TRACK_RECORD = {
  en: {
    title: 'Global Achievements',
    venturesTitle: 'Businesses founded',
  },
  ar: {
    title: 'إنجازات عالمية',
    venturesTitle: 'الشركات المؤسَّسة',
  },
  stats: [
    {
      value: '2012',
      en: 'Founded AvaFin in Latvia, which grew into a leading consumer finance provider and achieved a successful exit to the multinational Capitec Bank group.',
      ar: 'تأسيس AvaFin في لاتفيا، التي أصبحت من أبرز مزودي خدمات التمويل الاستهلاكي وتُوّجت بتخارج ناجح لصالح مجموعة Capitec Bank متعددة الجنسيات.',
    },
    {
      value: '12',
      en: 'Markets in operation, including the EU, the Middle East, Asia and Latin America.',
      ar: 'سوقاً قيد التشغيل، تشمل الاتحاد الأوروبي والشرق الأوسط وآسيا وأمريكا اللاتينية.',
    },
    {
      value: '#2',
      en: 'Fastest-growing company in Europe by Inc. 5000 Europe: Esketit.',
      ar: 'ثاني أسرع الشركات نمواً في أوروبا وفق تصنيف Inc. 5000 Europe: شركة Esketit.',
    },
    {
      value: '$500M',
      en: 'Raised to support lending operations.',
      ar: 'تم جمعها لدعم عمليات الإقراض.',
    },
    {
      value: '$200M',
      en: 'Projected 2025 revenue run rate for all founded businesses.',
      ar: 'معدل الإيرادات السنوي المتوقع لعام 2025 لجميع الشركات المؤسَّسة.',
    },
  ] as TrackRecordStat[],
  ventures: [
    'AvaFin',
    'Money for Finance',
    'Loanme',
    'ListoCredito',
    'Esketit',
    'Spanda Capital',
    'Nimbura',
    'NewSchool',
  ],
};

/* --------------------------------------------------------- Management team */

export const MANAGEMENT: TeamGroup = {
  id: 'management',
  en: {
    title: 'Management Team',
    intro:
      'Four senior leaders with extensive experience in fintech lending across emerging markets.',
  },
  ar: {
    title: 'فريق الإدارة',
    intro:
      'أربعة من كبار القادة يتمتعون بخبرة واسعة في الإقراض عبر التكنولوجيا المالية في الأسواق الناشئة.',
  },
  members: [
    {
      id: 'liga-trupa',
      initials: 'LT',
      photo: '/assets/team/liga-trupa.jpg',
      en: {
        name: 'Liga Trupa',
        role: 'Chief Executive Officer',
        bio: '18 years in the fintech industry across 15 markets. Before joining the Group, Liga held senior executive positions in non-bank lending institutions, where she led strategic initiatives, managed multi-million-dollar portfolios and drove organisational growth.',
      },
      ar: {
        name: 'ليغا تروبا',
        role: 'الرئيس التنفيذي',
        bio: '18 عاماً من الخبرة في قطاع التكنولوجيا المالية عبر 15 سوقاً. قبل انضمامها إلى المجموعة، شغلت ليغا مناصب تنفيذية عليا في مؤسسات إقراض غير مصرفية، حيث قادت مبادرات استراتيجية، وأدارت محافظ بملايين الدولارات، وأسهمت في تحقيق النمو المؤسسي.',
      },
    },
    {
      id: 'bashar-maayeh',
      initials: 'BM',
      photo: '/assets/team/bashar-maayeh.jpg',
      en: {
        name: 'Bashar Maayeh',
        role: 'Chief Operating Officer',
        bio: 'Joined the Group five years ago and has worked in the fintech sector for more than eight years. He brings more than 16 years of overall banking and finance experience, having moved from the audit and consultancy sector.',
      },
      ar: {
        name: 'بشار معايعة',
        role: 'الرئيس التنفيذي للعمليات',
        bio: 'انضم إلى المجموعة قبل خمس سنوات، ويعمل في قطاع التكنولوجيا المالية منذ أكثر من ثماني سنوات. يمتلك خبرة إجمالية تتجاوز 16 عاماً في القطاع المصرفي والمالي بعد انتقاله من قطاع التدقيق والاستشارات.',
      },
    },
    {
      id: 'sabine-plesuma',
      initials: 'SP',
      photo: '/assets/team/sabine-plesuma.jpg',
      en: {
        name: 'Sabine Plesuma',
        role: 'Chief Financial Officer',
        bio: 'Joined the Group five years ago, with eight years of previous experience in the banking industry and a further eight years of financial experience across multiple industries.',
      },
      ar: {
        name: 'سابينه بليسوما',
        role: 'المدير المالي',
        bio: 'انضمت إلى المجموعة قبل خمس سنوات، بعد ثماني سنوات من الخبرة في القطاع المصرفي، إضافة إلى ثماني سنوات من الخبرة المالية في قطاعات متعددة.',
      },
    },
    {
      id: 'atis-verdenhofs',
      initials: 'AV',
      photo: '/assets/team/atis-verdenhofs.jpg',
      en: {
        name: 'Atis Verdenhofs',
        role: 'Chief Risk Officer',
        bio: 'Has worked in non-bank lending institutions across various geographies since 2013, after almost ten years in banking institutions.',
      },
      ar: {
        name: 'أتيس فيردنهوفس',
        role: 'رئيس إدارة المخاطر',
        bio: 'يعمل في مؤسسات الإقراض غير المصرفية منذ عام 2013 في مناطق جغرافية متعددة، وقبل ذلك عمل قرابة عشر سنوات في المؤسسات المصرفية.',
      },
    },
  ],
};
