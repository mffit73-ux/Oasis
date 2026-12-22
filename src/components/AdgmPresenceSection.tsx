import { motion } from 'motion/react';
import { useState } from 'react';
import { CORPORATE_EMAIL } from '../config/corporate';
import { TranslationContent } from '../i18n/translations';

interface AdgmPresenceSectionProps {
  t: TranslationContent['adgm'];
}

export function AdgmPresenceSection({ t }: AdgmPresenceSectionProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>(t.disciplines[0].id);

  return (
    <section className="relative border-t border-[#F7F5F0]/10 bg-[#0B0F17] text-[#F7F5F0]">
      {/* Institutional Profile & Operating Principles */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: ADGM Institutional Profile */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            {/* Registered Entity Specification List */}
            <div className="rounded border border-[#F7F5F0]/15 bg-[#101622] p-6">
              <h2 className="border-b border-[#F7F5F0]/12 pb-3 text-sm font-semibold tracking-wide text-[#C8A96E]">
                {t.entityCardTitle}
              </h2>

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
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
              {t.disciplinesTitle}
            </h2>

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
                      <h3 className="font-editorial text-xl font-semibold text-[#F7F5F0] sm:text-2xl">
                        {item.title}
                      </h3>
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
