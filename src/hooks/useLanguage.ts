import { useEffect, useState } from 'react';
import { Language } from '../i18n/translations';

const STORAGE_KEY = 'oasis-lang';

function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'ar') {
      return stored;
    }
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); fall back to English.
  }
  return 'en';
}

/**
 * Shared language state for every page of the site.
 * Remembers the visitor's choice so it carries over between the home page
 * and the team page, and keeps <html lang/dir>, the title and the meta
 * description in sync.
 */
export function useLanguage(meta: Record<Language, { title: string; description: string }>) {
  const [lang, setLang] = useState<Language>(readStoredLanguage);
  const { title, description } = meta[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures; the choice simply won't be remembered.
    }
  }, [lang, title, description]);

  return [lang, setLang] as const;
}
