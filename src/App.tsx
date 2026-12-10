/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { AdgmPresenceSection } from './components/AdgmPresenceSection';
import { ContactSection } from './components/ContactSection';
import { CorePillarsSection } from './components/CorePillarsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Language, TRANSLATIONS } from './i18n/translations';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.meta.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t.meta.description);
    }
  }, [lang, t.meta.description, t.meta.title]);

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
