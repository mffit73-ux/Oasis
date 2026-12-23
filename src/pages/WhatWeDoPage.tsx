import {
  Check,
  Gauge,
  Plus,
  RefreshCw,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ContactCta } from '../components/ContactCta';
import { DecisionEngineDiagram } from '../components/DecisionEngineDiagram';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';
import { SectionHeader } from '../components/SectionHeader';
import { IMAGES } from '../config/images';
import { EASE, fadeUp } from '../config/motion';
import { TranslationContent } from '../i18n/translations';

type WhatWeDoText = TranslationContent['whatWeDo'];

const STAGE_ICONS = [ShieldCheck, Gauge, Scale, Users, SlidersHorizontal, RefreshCw];

function LendingSection({ t }: { t: WhatWeDoText['lending'] }) {
  return (
    <section
      id="lending-as-a-service"
      className="scroll-mt-[150px] bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="01" title={t.title} intro={t.intro} tone="light" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[182px] h-[560px] overflow-hidden rounded-sm bg-[#0B0F17]">
              <EditorialImage src={IMAGES.skyline} alt="" className="h-full w-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
              {t.stepsTitle}
            </h3>
            <ol className="mt-6">
              {t.steps.map((step, index) => (
                <motion.li
                  key={step.title}
                  {...fadeUp}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative flex gap-6 pb-9 last:pb-0"
                >
                  {index < t.steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 start-6 top-12 w-px bg-[#C8A96E]/60"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="font-editorial flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B0F17] text-xl font-semibold text-[#C8A96E]"
                  >
                    {index + 1}
                  </span>
                  <div className="pt-1.5">
                    <h4 className="font-editorial text-2xl font-semibold tracking-tight">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base">
                      {step.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <h3 className="mt-16 text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
          {t.includedTitle}
        </h3>
        <ul className="mt-5 grid gap-px overflow-hidden rounded border border-[#0B0F17]/12 bg-[#0B0F17]/12 sm:grid-cols-2 lg:grid-cols-3">
          {t.included.map((item) => (
            <li key={item.title} className="bg-white p-6 sm:p-7">
              <h4 className="font-editorial text-xl font-semibold sm:text-2xl">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#0B0F17]/75">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function EngineSection({ t }: { t: WhatWeDoText['engine'] }) {
  return (
    <section
      id="decision-engine"
      className="scroll-mt-[150px] bg-[#0B0F17] py-20 text-[#F7F5F0] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="02" title={t.title} intro={t.intro} tone="dark" />

        <motion.div {...fadeUp} transition={{ duration: 0.5, ease: EASE }} className="mt-12">
          <DecisionEngineDiagram t={t} />
        </motion.div>

        <h3 className="mt-16 text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
          {t.stagesTitle}
        </h3>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.stages.map((stage, index) => {
            const Icon = STAGE_ICONS[index % STAGE_ICONS.length];
            return (
              <motion.li
                key={stage.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.04, ease: EASE }}
                className="rounded border border-[#F7F5F0]/12 bg-[#0E1420] p-7"
              >
                <div aria-hidden="true" className="flex items-center justify-between">
                  <Icon className="h-6 w-6 text-[#C8A96E]" />
                  <span className="font-editorial text-2xl font-semibold text-[#C8A96E]/60">
                    {index + 1}
                  </span>
                </div>
                <h4 className="font-editorial mt-4 text-2xl font-semibold">{stage.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F7F5F0]/75">{stage.body}</p>
              </motion.li>
            );
          })}
        </ol>

        <h3 className="mt-16 text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
          {t.principlesTitle}
        </h3>
        <ul className="mt-5 grid gap-x-8 gap-y-8 border-t border-[#F7F5F0]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.principles.map((item) => (
            <li key={item.title}>
              <h4 className="font-editorial text-2xl font-semibold">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#F7F5F0]/75">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm leading-relaxed text-[#F7F5F0]/65">{t.note}</p>
      </div>
    </section>
  );
}

function ScoringSection({ t }: { t: WhatWeDoText['scoring'] }) {
  return (
    <section
      id="credit-scoring"
      className="scroll-mt-[150px] bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="03" title={t.title} intro={t.intro} tone="light" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
            {t.items.map((item, index) => (
              <motion.article
                key={item.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
                className="border-t-2 border-[#C8A96E] pt-5"
              >
                <h3 className="font-editorial text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base">
                  {item.body}
                </p>
              </motion.article>
            ))}
          </div>
          <div className="min-h-[280px] overflow-hidden rounded-sm bg-[#0B0F17] lg:col-span-5">
            <EditorialImage src={IMAGES.tower} alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection({ t }: { t: WhatWeDoText['faq'] }) {
  return (
    <section
      id="questions"
      className="border-b border-[#0B0F17]/12 bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <h2 className="font-editorial text-balance-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:col-span-4">
          {t.title}
        </h2>
        <div className="border-t border-[#0B0F17]/15 lg:col-span-8">
          {t.items.map((item) => (
            <details key={item.title} className="group border-b border-[#0B0F17]/15">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E] [&::-webkit-details-marker]:hidden">
                {item.title}
                <Plus
                  className="h-5 w-5 shrink-0 text-[#8C6D32] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base">
                {item.body}
              </p>
            </details>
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
        <SectionHeader index="04" title={t.title} intro={t.intro} tone="light" />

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
            image={IMAGES.atrium}
          />
          <LendingSection t={t.whatWeDo.lending} />
          <EngineSection t={t.whatWeDo.engine} />
          <ScoringSection t={t.whatWeDo.scoring} />
          <RolesSection t={t.whatWeDo.roles} />
          <FaqSection t={t.whatWeDo.faq} />
          <ContactCta t={t.cta} lang={lang} title={t.whatWeDo.ctaTitle} body={t.whatWeDo.ctaBody} />
        </>
      )}
    </PageLayout>
  );
}
