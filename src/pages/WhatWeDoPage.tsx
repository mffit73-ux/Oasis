import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ContactCta } from '../components/ContactCta';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';
import { SectionHeader } from '../components/SectionHeader';
import { EASE, fadeUp } from '../config/motion';
import { TranslationContent } from '../i18n/translations';

type WhatWeDoText = TranslationContent['whatWeDo'];

function LendingSection({ t }: { t: WhatWeDoText['lending'] }) {
  return (
    <section id="lending-as-a-service" className="bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="01" title={t.title} intro={t.intro} tone="light" />

        <h3 className="mt-12 text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
          {t.stepsTitle}
        </h3>
        <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, index) => (
            <motion.li
              key={step.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
              className="rounded border border-[#0B0F17]/12 bg-white p-6"
            >
              <span
                aria-hidden="true"
                className="font-editorial text-4xl font-semibold leading-none text-[#C8A96E]"
              >
                {index + 1}
              </span>
              <h4 className="font-editorial mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                {step.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0B0F17]/75">{step.body}</p>
            </motion.li>
          ))}
        </ol>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-12 border-t border-[#0B0F17]/12 pt-8"
        >
          <h3 className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
            {t.includedTitle}
          </h3>
          <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#0B0F17]/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D32]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function ScoringSection({ t }: { t: WhatWeDoText['scoring'] }) {
  return (
    <section id="credit-scoring" className="bg-[#0B0F17] py-20 text-[#F7F5F0] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="02" title={t.title} intro={t.intro} tone="dark" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.items.map((item, index) => (
            <motion.article
              key={item.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
              className="rounded border border-[#F7F5F0]/12 bg-[#0E1420] p-7"
            >
              <h3 className="font-editorial text-2xl font-semibold tracking-tight text-[#F7F5F0]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F5F0]/75 sm:text-base">
                {item.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RolesSection({ t }: { t: WhatWeDoText['roles'] }) {
  const columns = [
    { title: t.partnerTitle, items: t.partner },
    { title: t.oasisTitle, items: t.oasis },
  ];

  return (
    <section
      id="who-does-what"
      className="border-b border-[#0B0F17]/12 bg-[#EFECE4] py-20 text-[#0B0F17] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="03" title={t.title} intro={t.intro} tone="light" />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {columns.map((column, index) => (
            <motion.div
              key={column.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
              className="rounded border border-[#0B0F17]/12 bg-white p-7 sm:p-8"
            >
              <h3 className="font-editorial text-2xl font-semibold tracking-tight">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3 border-t border-[#0B0F17]/12 pt-5">
                {column.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0B0F17]/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D32]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#0B0F17]/70">{t.note}</p>
      </div>
    </section>
  );
}

export function WhatWeDoPage() {
  return (
    <PageLayout page="whatWeDo" getMeta={(t) => t.whatWeDo.meta}>
      {(t, lang) => (
        <>
          <PageHeader
            kicker={t.whatWeDo.kicker}
            title={t.whatWeDo.title}
            intro={t.whatWeDo.intro}
            image="/src/assets/images/pillar_holding_activities_1796890348384.jpg"
          />
          <LendingSection t={t.whatWeDo.lending} />
          <ScoringSection t={t.whatWeDo.scoring} />
          <RolesSection t={t.whatWeDo.roles} />
          <ContactCta t={t.cta} lang={lang} title={t.whatWeDo.ctaTitle} body={t.whatWeDo.ctaBody} />
        </>
      )}
    </PageLayout>
  );
}
