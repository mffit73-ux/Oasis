import { Check, Handshake } from 'lucide-react';
import { motion } from 'motion/react';
import { EASE, fadeUp } from '../config/motion';
import { TranslationContent } from '../i18n/translations';

interface RoleListProps {
  title: string;
  items: string[];
  className: string;
}

function RoleList({ title, items, className }: RoleListProps) {
  return (
    <div className={`border-t-2 pt-6 ${className}`}>
      <h3 className="font-editorial text-3xl font-semibold tracking-tight">{title}</h3>
      <ul className="mt-5 space-y-4">
        {items.map((item, index) => (
          <motion.li
            key={item}
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.15 + index * 0.12, ease: EASE }}
            className="flex items-start gap-3 text-sm leading-relaxed text-[#0B0F17]/85 sm:text-base"
          >
            <Check className="mt-1 h-4 w-4 shrink-0 text-[#8C6D32]" aria-hidden="true" />
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Two rings, the licensed partner and Oasis, drift together and share the middle. */
export function PartnershipRings({ t }: { t: TranslationContent['whatWeDo']['roles'] }) {
  return (
    <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_20rem_1fr] lg:gap-12">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.6, ease: EASE }}
        aria-hidden="true"
        className="relative mx-auto h-48 w-72 sm:w-80 lg:order-2"
      >
        <div className="rings-partner absolute start-0 top-0 flex h-48 w-48 items-center rounded-full border border-[#0B0F17]/45 bg-[#0B0F17]/[0.06] pe-20 ps-5">
          <span className="font-editorial text-lg font-semibold leading-tight">
            {t.partnerTitle}
          </span>
        </div>
        <div className="rings-oasis absolute end-0 top-0 flex h-48 w-48 items-center justify-end rounded-full border border-[#8C6D32]/60 bg-[#C8A96E]/30 pe-6 ps-20">
          <span className="font-editorial text-xl font-semibold leading-tight">{t.oasisTitle}</span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="rings-shared flex h-12 w-12 items-center justify-center rounded-full bg-[#0B0F17] text-[#C8A96E]">
            <Handshake className="h-6 w-6" />
          </span>
        </div>
      </motion.div>

      <RoleList
        title={t.partnerTitle}
        items={t.partner}
        className="border-[#0B0F17]/60 lg:order-1 lg:self-start"
      />
      <RoleList
        title={t.oasisTitle}
        items={t.oasis}
        className="border-[#C8A96E] lg:order-3 lg:self-start"
      />
    </div>
  );
}
