import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EASE, fadeUp } from '../config/motion';
import { PAGE_PATHS } from '../config/navigation';
import { FOUNDERS, MANAGEMENT } from '../config/team';
import { Language, TranslationContent } from '../i18n/translations';

interface LeadershipStripProps {
  t: TranslationContent['leadership'];
  portraitAlt: string;
  lang: Language;
}

/** Portraits of the founders and management, linking to the team page. */
export function LeadershipStrip({ t, portraitAlt, lang }: LeadershipStripProps) {
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const people = [...FOUNDERS.members, ...MANAGEMENT.members];

  return (
    <section className="border-b border-[#0B0F17]/12 bg-[#EFECE4] py-20 text-[#0B0F17] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
              {t.kicker}
            </p>
            <h2 className="font-editorial text-balance-heading mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base lg:col-span-5">
            {t.intro}
          </p>
        </motion.div>

        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {people.map((person, index) => (
            <motion.li
              key={person.id}
              {...fadeUp}
              transition={{ duration: 0.45, delay: index * 0.04, ease: EASE }}
            >
              <div className="h-28 w-28 overflow-hidden rounded-full ring-1 ring-[#C8A96E]/70 ring-offset-4 ring-offset-[#EFECE4]">
                <img
                  src={person.photo}
                  alt={`${portraitAlt} ${person[lang].name}`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale"
                />
              </div>
              <p className="font-editorial mt-5 text-lg font-semibold leading-tight">
                {person[lang].name}
              </p>
              <p className="mt-1 text-xs font-medium text-[#8C6D32]">{person[lang].role}</p>
            </motion.li>
          ))}
        </ul>

        <a
          href={PAGE_PATHS.team}
          className="mt-10 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#8C6D32] transition-colors hover:text-[#0B0F17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
        >
          {t.linkLabel}
          <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
