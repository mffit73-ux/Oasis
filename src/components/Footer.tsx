import { Mail } from 'lucide-react';
import { CORPORATE_EMAIL } from '../config/corporate';
import { TranslationContent } from '../i18n/translations';
import { SitePage, TEAM_PAGE_PATH } from './Navbar';

interface FooterProps {
  t: TranslationContent['footer'];
  nav: TranslationContent['nav'];
  currentPage?: SitePage;
}

export function Footer({ t, nav, currentPage = 'home' }: FooterProps) {
  const homePrefix = currentPage === 'home' ? '' : '/';

  const links = [
    { href: `${homePrefix}#activities`, label: nav.activities },
    { href: `${homePrefix}#adgm-presence`, label: nav.adgm },
    { href: `${homePrefix}#governance`, label: nav.governance },
    { href: TEAM_PAGE_PATH, label: nav.team },
    { href: `${homePrefix}#contact`, label: nav.contact },
  ];

  return (
    <footer className="border-t border-[#0B0F17]/15 bg-[#F7F5F0] text-[#0B0F17]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Prominent Company Logo & Entity Summary */}
          <div className="lg:col-span-4">
            <a
              href={currentPage === 'home' ? '#top' : '/'}
              aria-label={nav.homeLabel}
              className="inline-block py-1"
            >
              <img
                src="/assets/aistudio/Oasis_Logo__1__16564692.png"
                alt="OASIS FINTECH HOLDINGS LTD"
                className="h-11 w-auto object-contain sm:h-12"
              />
            </a>
            <p className="font-editorial mt-5 text-lg font-semibold text-[#0B0F17]">
              {t.entityName}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#0B0F17]/70 sm:text-sm">
              {t.summary}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-[#8C6D32]">
              {t.quickLinksHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-[#0B0F17]/75 transition-colors hover:text-[#0B0F17]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Email Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#8C6D32]">
              {t.contactHeading}
            </h3>
            <div className="mt-4">
              <a
                href={`mailto:${CORPORATE_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0F17] underline decoration-[#C8A96E] underline-offset-4 transition-colors hover:text-[#8C6D32]"
              >
                <Mail className="h-4 w-4 text-[#8C6D32]" aria-hidden="true" />
                <span className="font-mono-tabular">{CORPORATE_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Registered Office */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#8C6D32]">
              {t.jurisdictionHeading}
            </h3>
            <p className="mt-4 text-sm font-semibold text-[#0B0F17]">
              {t.jurisdictionText}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#0B0F17]/70 sm:text-sm">
              {t.addressShort}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#0B0F17]/12 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#0B0F17]/60">{t.copyright}</p>
          <p className="text-xs text-[#0B0F17]/60">{t.jurisdictionBadge}</p>
        </div>
      </div>
    </footer>
  );
}
