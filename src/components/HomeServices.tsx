import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../config/images';
import { EASE, fadeUp } from '../config/motion';
import { PAGE_PATHS } from '../config/navigation';
import { Language, TranslationContent } from '../i18n/translations';
import { DecisionEngineDiagram } from './DecisionEngineDiagram';
import { EditorialImage } from './EditorialImage';
import { LendingJourney } from './LendingJourney';

interface HomeServicesProps {
  t: TranslationContent['home']['services'];
  lending: TranslationContent['whatWeDo']['lending'];
  engine: TranslationContent['whatWeDo']['engine'];
  lang: Language;
}

/** Home page introduction to lending as a service and credit scoring. */
export function HomeServices({ t, lending, engine, lang }: HomeServicesProps) {
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const services = [
    {
      href: `${PAGE_PATHS.whatWeDo}#lending-as-a-service`,
      title: t.lendingTitle,
      body: t.lendingBody,
      image: IMAGES.atrium,
    },
    {
      href: `${PAGE_PATHS.whatWeDo}#credit-scoring`,
      title: t.scoringTitle,
      body: t.scoringBody,
      image: IMAGES.tower,
    },
  ];

  return (
    <section className="bg-[#0B0F17] py-20 text-[#F7F5F0] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
              {t.kicker}
            </p>
            <h2 className="font-editorial text-balance-heading mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#F7F5F0]/75 sm:text-base lg:col-span-4">
            {t.intro}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => (
            <motion.a
              key={service.href}
              href={service.href}
              {...fadeUp}
              transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
              className="group relative flex min-h-[380px] items-end overflow-hidden rounded border border-[#F7F5F0]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E] sm:min-h-[440px]"
            >
              <span aria-hidden="true" className="absolute inset-0">
                <EditorialImage
                  src={service.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/75 to-[#0B0F17]/20" />
              </span>
              <span className="relative block p-7 sm:p-9">
                <span className="font-editorial block text-3xl font-semibold tracking-tight sm:text-4xl">
                  {service.title}
                </span>
                <span className="mt-3 block max-w-md text-sm leading-relaxed text-[#F7F5F0]/85 sm:text-base">
                  {service.body}
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C8A96E]">
                  {t.linkLabel}
                  <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </motion.a>
          ))}
        </div>

        <motion.div {...fadeUp} transition={{ duration: 0.5, ease: EASE }} className="mt-6">
          <LendingJourney t={lending} compact />
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.5, ease: EASE }} className="mt-6">
          <DecisionEngineDiagram t={engine} />
        </motion.div>
      </div>
    </section>
  );
}
