import { motion } from 'motion/react';
import { useState } from 'react';
import { CORPORATE_EMAIL } from '../config/corporate';
import { TranslationContent } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';

interface AdgmPresenceSectionProps {
  t: TranslationContent['adgm'];
}

export function AdgmPresenceSection({ t }: AdgmPresenceSectionProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>(t.disciplines[0].id);

  return (
    <section
      id="adgm-presence"
      className="relative bg-[#0B0F17] text-[#F7F5F0]"
    >
      {/* Full-Bleed Architectural Al Reem Island / ADGM Showcase */}
      <div className="relative h-[340px] w-full overflow-hidden sm:h-[420px] lg:h-[480px]">
        <EditorialImage
          src="/src/assets/images/adgm_sky_tower_architecture_1796890349562.jpg"
          alt={t.imageAlt}
          fallbackTitle={t.imageCaption}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/45 to-[#0B0F17]/30"
        />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <p className="font-editorial text-sm italic text-[#C8A96E] sm:text-base">
            {t.imageCaption}
          </p>
        </div>
      </div>

      {/* Institutional Profile & Operating Principles */}
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: ADGM Institutional Profile */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
              {t.sectionKicker}
            </p>
            <h2 className="font-editorial text-balance-heading mt-3 text-3xl font-semibold tracking-tight text-[#F7F5F0] sm:text-4xl lg:text-[2.75rem]">
              {t.sectionTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F7F5F0]/75 sm:text-base">
              {t.sectionIntro}
            </p>

            {/* Registered Entity Specification List */}
            <div className="mt-8 rounded border border-[#F7F5F0]/15 bg-[#101622] p-6">
              <h3 className="border-b border-[#F7F5F0]/12 pb-3 text-sm font-semibold tracking-wide text-[#C8A96E]">
                {t.entityCardTitle}
              </h3>

              <dl className="divide-y divide-[#F7F5F0]/10">
                {t.entityRows.map((row) => {
                  const isEmail = row.value === CORPORATE_EMAIL;
                  return (
                    <div key={row.label} className="py-3.5 first:pt-4 last:pb-0">
                      <dt className="text-xs font-medium text-[#F7F5F0]/55">{row.label}</dt>
                      <dd className="mt-1 text-sm font-medium leading-relaxed text-[#F7F5F0]">
                        {isEmail ? (
                          <a
                            href={`mailto:${CORPORATE_EMAIL}`}
                            className="font-mono-tabular text-[#C8A96E] underline decoration-[#C8A96E]/40 underline-offset-4 transition-colors hover:text-[#DFC592]"
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </motion.div>

          {/* Right Column: Institutional Operating Principles */}
          <motion.div
            id="governance"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <h3 className="text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
              {t.disciplinesTitle}
            </h3>

            <div className="mt-5 space-y-4">
              {t.disciplines.map((item) => {
                const isFocused = selectedDiscipline === item.id;
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedDiscipline(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDiscipline(item.id);
                      }
                    }}
                    aria-expanded={isFocused}
                    className={`cursor-pointer rounded border p-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E] ${
                      isFocused
                        ? 'border-[#C8A96E]/60 bg-[#131B2A]'
                        : 'border-[#F7F5F0]/12 bg-[#0E1420] hover:border-[#F7F5F0]/25'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-editorial text-2xl font-semibold text-[#C8A96E]">
                        {item.index}
                      </span>
                      <h4 className="font-editorial text-xl font-semibold text-[#F7F5F0] sm:text-2xl">
                        {item.title}
                      </h4>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#F7F5F0]/80">
                      {item.summary}
                    </p>

                    <div className="mt-4 grid gap-3 border-t border-[#F7F5F0]/10 pt-4 sm:grid-cols-2 sm:gap-5">
                      {item.points.map((pt) => (
                        <p key={pt} className="text-xs leading-relaxed text-[#F7F5F0]/65">
                          {pt}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
