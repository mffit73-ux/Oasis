import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EASE, fadeUp } from '../config/motion';
import { PAGE_PATHS } from '../config/navigation';
import { Language, TranslationContent } from '../i18n/translations';
import { PILLAR_IMAGES } from './CorePillarsSection';
import { EditorialImage } from './EditorialImage';

interface HomeActivitiesProps {
  t: TranslationContent['home']['activities'];
  pillars: TranslationContent['pillars']['items'];
  lang: Language;
}

/** Home page summary of the core activities. */
export function HomeActivities({ t, pillars, lang }: HomeActivitiesProps) {
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28">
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

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              {...fadeUp}
              transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#0B0F17]">
                <EditorialImage
                  src={PILLAR_IMAGES[pillar.id]}
                  alt={pillar.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="font-editorial mt-5 text-xl font-semibold tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0B0F17]/75">{pillar.summary}</p>
            </motion.article>
          ))}
        </div>

        <a
          href={PAGE_PATHS.activities}
          className="mt-10 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#8C6D32] transition-colors hover:text-[#0B0F17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
        >
          {t.linkLabel}
          <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
