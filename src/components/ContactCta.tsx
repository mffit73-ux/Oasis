import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { CORPORATE_EMAIL } from '../config/corporate';
import { EASE, fadeUp } from '../config/motion';
import { PAGE_PATHS } from '../config/navigation';
import { Language, TranslationContent } from '../i18n/translations';

interface ContactCtaProps {
  t: TranslationContent['cta'];
  lang: Language;
  title?: string;
  body?: string;
}

/** Closing block that sends visitors to the contact page. */
export function ContactCta({ t, lang, title, body }: ContactCtaProps) {
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-[#F7F5F0] text-[#0B0F17]">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.45, ease: EASE }}
        className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:px-8"
      >
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
            {t.kicker}
          </p>
          <h2 className="font-editorial text-balance-heading mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title ?? t.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base">
            {body ?? t.body}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
          <a
            href={PAGE_PATHS.contact}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded bg-[#0B0F17] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors duration-150 hover:bg-[#161D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
          >
            <span>{t.button}</span>
            <DirectionalArrow className="h-4 w-4 text-[#C8A96E]" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${CORPORATE_EMAIL}`}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap px-2 text-sm font-medium text-[#0B0F17]/80 transition-colors hover:text-[#8C6D32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
          >
            <Mail className="h-4 w-4 text-[#8C6D32]" aria-hidden="true" />
            <span className="font-mono-tabular">{CORPORATE_EMAIL}</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
