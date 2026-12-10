import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { TranslationContent } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';

interface CorePillarsSectionProps {
  t: TranslationContent['pillars'];
}

const PILLAR_IMAGES: Record<'planning' | 'liquidity' | 'holding', string> = {
  planning: '/src/assets/images/pillar_treasury_planning_1796890348405.jpg',
  liquidity: '/src/assets/images/pillar_cash_liquidity_1796890348327.jpg',
  holding: '/src/assets/images/pillar_holding_activities_1796890348384.jpg',
};

export function CorePillarsSection({ t }: CorePillarsSectionProps) {
  return (
    <section id="activities" className="bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-[#0B0F17]/15 pb-10"
        >
          <p className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
            {t.sectionKicker}
          </p>
          <div className="mt-3 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="font-editorial text-balance-heading text-3xl font-semibold tracking-tight text-[#0B0F17] sm:text-4xl lg:col-span-7 lg:text-5xl">
              {t.sectionTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base lg:col-span-5">
              {t.sectionIntro}
            </p>
          </div>
        </motion.div>

        {/* Alternating Asymmetric Architectural Editorial Rows */}
        <div className="divide-y divide-[#0B0F17]/12">
          {t.items.map((pillar, index) => {
            const reverseLayout = index % 2 === 1;
            const imageSrc = PILLAR_IMAGES[pillar.id];

            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group grid gap-8 py-14 sm:py-18 lg:grid-cols-12 lg:items-center lg:gap-14"
              >
                {/* Architectural Photography Frame */}
                <div
                  className={`lg:col-span-6 ${
                    reverseLayout ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <figure>
                    <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#0B0F17]/10 bg-[#0B0F17]">
                      <EditorialImage
                        src={imageSrc}
                        alt={pillar.imageAlt}
                        fallbackTitle={pillar.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="font-editorial mt-3 text-xs italic text-[#0B0F17]/60 sm:text-sm">
                      {pillar.imageCaption}
                    </figcaption>
                  </figure>
                </div>

                {/* Editorial Mandate Narrative */}
                <div
                  className={`lg:col-span-6 ${
                    reverseLayout ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-editorial text-4xl font-semibold text-[#C8A96E] sm:text-5xl">
                      {pillar.index}
                    </span>
                    <span className="text-xs font-medium tracking-wider text-[#0B0F17]/60">
                      {pillar.subtitle}
                    </span>
                  </div>

                  <h3 className="font-editorial text-balance-heading mt-4 text-2xl font-semibold tracking-tight text-[#0B0F17] sm:text-3xl lg:text-4xl">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-base font-medium leading-relaxed text-[#0B0F17]/90">
                    {pillar.summary}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#0B0F17]/70 sm:text-base">
                    {pillar.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-[#0B0F17]/12 pt-6">
                    {pillar.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-3 text-sm text-[#0B0F17]/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D32]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
