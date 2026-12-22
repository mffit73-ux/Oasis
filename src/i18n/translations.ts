import { ar } from './ar';
import { en } from './en';
import { Language, TranslationContent } from './types';

export type { Language, PageMeta, PillarContent, ServiceItem, TranslationContent } from './types';

/** All text on the site. Edit the English in ./en.ts and the Arabic in ./ar.ts. */
export const TRANSLATIONS: Record<Language, TranslationContent> = { en, ar };
