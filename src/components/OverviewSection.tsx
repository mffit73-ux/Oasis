import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EASE, fadeUp } from '../config/motion';
import { PAGE_PATHS } from '../config/navigation';
import { Language, TranslationContent } from '../i18n/translations';

interface OverviewSectionProps {
  t: TranslationContent['overview'];
  lang: Language;
}

/** Home page cards that lead to the other pages. */
export function OverviewSection({ t, lang }: OverviewSectionProps) {
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.45, ease: EASE }}
          className="border-b border-[#0B0F17]/15 pb-10"
        >
          <p className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
            {t.kicker}
          </p>
          <div className="mt-3 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="font-editorial text-balance-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:col-span-7 lg:text-5xl">
              {t.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base lg:col-span-5">
              {t.intro}
            </p>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.cards.map((card, index) => (
            <motion.a
              key={card.page}
              href={PAGE_PATHS[card.page]}
              {...fadeUp}
              transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
              className="group flex flex-col rounded border border-[#0B0F17]/12 bg-white p-7 transition-colors duration-200 hover:border-[#C8A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E] sm:p-8"
            >
              <h3 className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base">
                {card.body}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#8C6D32]">
                {t.linkLabel}
                <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
