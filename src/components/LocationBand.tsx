import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { OFFICE_MAP_URL } from '../config/corporate';
import { IMAGES } from '../config/images';
import { EASE, fadeUp } from '../config/motion';
import { TranslationContent } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';

interface LocationBandProps {
  t: TranslationContent['location'];
  address: string;
}

/** Full-width picture of Al Reem Island with the office address on top. */
export function LocationBand({ t, address }: LocationBandProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B0F17] text-[#F7F5F0]">
      <div className="absolute inset-0" aria-hidden="true">
        <EditorialImage
          src={IMAGES.waterfront}
          alt=""
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/55 to-[#0B0F17]/25" />
      </div>

      <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-end px-4 py-14 sm:px-6 lg:min-h-[540px] lg:px-8">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-xl rounded border border-[#F7F5F0]/15 bg-[#0B0F17]/85 p-7 sm:p-9"
        >
          <p className="text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
            {t.kicker}
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#F7F5F0]/80 sm:text-base">{t.body}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#F7F5F0]/65">{address}</p>
          <a
            href={OFFICE_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded bg-[#C8A96E] px-5 py-2.5 text-sm font-semibold text-[#0B0F17] transition-colors hover:bg-[#D8BD88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {t.mapLabel}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
