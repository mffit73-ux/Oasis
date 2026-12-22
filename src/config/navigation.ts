import { TranslationContent } from '../i18n/translations';

/** Every page of the site and its address. Each one has a matching index.html folder. */
export const PAGE_PATHS = {
  home: '/',
  whatWeDo: '/what-we-do/',
  activities: '/activities/',
  governance: '/governance/',
  team: '/team/',
  contact: '/contact/',
} as const;

export type SitePage = keyof typeof PAGE_PATHS;

/** Pages listed in the header and the footer, in order. */
const MENU_PAGES = ['whatWeDo', 'activities', 'governance', 'team', 'contact'] as const;

export function getMenuLinks(t: TranslationContent['nav'], currentPage: SitePage) {
  return MENU_PAGES.map((page) => ({
    href: PAGE_PATHS[page],
    label: t[page],
    current: page === currentPage,
  }));
}

/** Old one-page links (for example /#contact) and the page each section moved to. */
export const MOVED_SECTIONS: Record<string, string> = {
  '#activities': PAGE_PATHS.activities,
  '#adgm-presence': PAGE_PATHS.governance,
  '#governance': PAGE_PATHS.governance,
  '#contact': PAGE_PATHS.contact,
};
