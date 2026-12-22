import { MotionConfig } from 'motion/react';
import { ReactNode, useEffect } from 'react';
import { SitePage } from '../config/navigation';
import { useLanguage } from '../hooks/useLanguage';
import { Language, PageMeta, TRANSLATIONS, TranslationContent } from '../i18n/translations';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface PageLayoutProps {
  page: SitePage;
  getMeta: (t: TranslationContent) => PageMeta;
  children: (t: TranslationContent, lang: Language) => ReactNode;
}

/** Header, footer and language handling shared by every page. */
export function PageLayout({ page, getMeta, children }: PageLayoutProps) {
  const [lang, setLang] = useLanguage({
    en: getMeta(TRANSLATIONS.en),
    ar: getMeta(TRANSLATIONS.ar),
  });
  const t = TRANSLATIONS[lang];

  // The page is drawn after the browser looks for the #section in the address, so scroll there now.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      document.getElementById(id)?.scrollIntoView();
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#F7F5F0] text-[#0B0F17]">
        <Navbar lang={lang} onChangeLang={setLang} t={t.nav} currentPage={page} />
        <main>{children(t, lang)}</main>
        <Footer t={t.footer} nav={t.nav} currentPage={page} />
      </div>
    </MotionConfig>
  );
}
