import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Language, TranslationContent } from '../i18n/translations';

export type SitePage = 'home' | 'team';

export const TEAM_PAGE_PATH = '/team/';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationContent['nav'];
  currentPage?: SitePage;
}

export function Navbar({ lang, onChangeLang, t, currentPage = 'home' }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Section links scroll in place on the home page and go back to it from other pages.
  const homePrefix = currentPage === 'home' ? '' : '/';

  const navLinks = [
    { href: `${homePrefix}#activities`, label: t.activities, current: false },
    { href: `${homePrefix}#adgm-presence`, label: t.adgm, current: false },
    { href: `${homePrefix}#governance`, label: t.governance, current: false },
    { href: TEAM_PAGE_PATH, label: t.team, current: currentPage === 'team' },
    { href: `${homePrefix}#contact`, label: t.contact, current: false },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 h-[150px] w-full border-b border-[#0B0F17]/10 bg-[#F7F5F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[150px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Prominent Company Logo */}
        <a
          href={currentPage === 'home' ? '#top' : '/'}
          aria-label={t.homeLabel}
          className="flex shrink-0 items-center py-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96E]"
        >
          <img
            src="/assets/aistudio/Oasis_Logo__1__16564692.png"
            alt="OASIS FINTECH HOLDINGS LTD"
            className="h-[120px] w-[200px] object-contain"
          />
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 font-[Georgia] text-[17px] font-medium text-[#0B0F17]/75 xl:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.current ? 'page' : undefined}
              className="nav-link-underline shrink-0 whitespace-nowrap py-1 text-[#0B0F17]/80 transition-colors duration-150 hover:text-[#0B0F17] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA */}
        <div className="hidden shrink-0 items-center gap-3.5 xl:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded border border-[#0B0F17]/15 bg-[#EFECE4] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-xs px-3 py-1 text-xs font-semibold tracking-wider transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C8A96E] ${
                lang === 'en'
                  ? 'bg-[#0B0F17] text-[#F7F5F0]'
                  : 'text-[#0B0F17]/70 hover:text-[#0B0F17]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-xs px-3 py-1 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C8A96E] ${
                lang === 'ar'
                  ? 'bg-[#0B0F17] text-[#F7F5F0]'
                  : 'text-[#0B0F17]/70 hover:text-[#0B0F17]'
              }`}
            >
              العربية
            </button>
          </div>

          <a
            href={`${homePrefix}#contact`}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center whitespace-nowrap rounded border border-[#0B0F17] bg-[#0B0F17] px-5 py-2 text-xs font-semibold tracking-wide text-[#F7F5F0] transition-colors duration-150 hover:border-[#C8A96E] hover:bg-[#161D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
          >
            {t.cta}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded border border-[#0B0F17]/15 bg-[#EFECE4] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-xs px-2.5 py-1 text-xs font-semibold transition-colors ${
                lang === 'en' ? 'bg-[#0B0F17] text-[#F7F5F0]' : 'text-[#0B0F17]/70'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-xs px-2.5 py-1 text-xs font-semibold transition-colors ${
                lang === 'ar' ? 'bg-[#0B0F17] text-[#F7F5F0]' : 'text-[#0B0F17]/70'
              }`}
            >
              AR
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.menuCloseAria : t.menuOpenAria}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#0B0F17]/15 bg-[#F7F5F0] text-[#0B0F17] transition-colors hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#0B0F17]/10 bg-[#F7F5F0] px-4 pb-6 pt-4 shadow-xl xl:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  aria-current={link.current ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded px-3 text-sm font-medium transition-colors hover:bg-[#EFECE4] hover:text-[#0B0F17] ${
                    link.current
                      ? 'bg-[#EFECE4] text-[#0B0F17]'
                      : 'text-[#0B0F17]/85'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#0B0F17]/10 pt-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-medium text-[#0B0F17]/60">
                  {lang === 'en' ? 'Language' : 'اللغة'}
                </span>
                <div className="inline-flex items-center rounded border border-[#0B0F17]/15 bg-[#EFECE4] p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      onChangeLang('en');
                      setMobileOpen(false);
                    }}
                    className={`min-h-[36px] rounded-xs px-3 py-1 text-xs font-semibold ${
                      lang === 'en' ? 'bg-[#0B0F17] text-[#F7F5F0]' : 'text-[#0B0F17]/70'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onChangeLang('ar');
                      setMobileOpen(false);
                    }}
                    className={`min-h-[36px] rounded-xs px-3 py-1 text-xs font-semibold ${
                      lang === 'ar' ? 'bg-[#0B0F17] text-[#F7F5F0]' : 'text-[#0B0F17]/70'
                    }`}
                  >
                    العربية
                  </button>
                </div>
              </div>

              <a
                href={`${homePrefix}#contact`}
                onClick={handleNavClick}
                className="flex min-h-[44px] w-full items-center justify-center rounded bg-[#0B0F17] px-4 py-2.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#161D2B]"
              >
                {t.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
