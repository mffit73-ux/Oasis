/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AdgmPresenceSection } from './components/AdgmPresenceSection';
import { ContactSection } from './components/ContactSection';
import { CorePillarsSection } from './components/CorePillarsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { useLanguage } from './hooks/useLanguage';
import { TRANSLATIONS } from './i18n/translations';

const HOME_META = {
  en: TRANSLATIONS.en.meta,
  ar: TRANSLATIONS.ar.meta,
};

export default function App() {
  const [lang, setLang] = useLanguage(HOME_META);
  const t = TRANSLATIONS[lang];

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className="min-h-screen bg-[#F7F5F0] text-[#0B0F17]"
      >
        <Navbar lang={lang} onChangeLang={setLang} t={t.nav} />

        <main>
          <HeroSection t={t.hero} lang={lang} />
          <CorePillarsSection t={t.pillars} />
          <AdgmPresenceSection t={t.adgm} />
          <ContactSection t={t.contact} lang={lang} />
        </main>

        <Footer t={t.footer} nav={t.nav} />
      </div>
    </MotionConfig>
  );
}
