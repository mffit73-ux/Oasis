import { motion } from 'motion/react';
import { EASE } from '../config/motion';
import { EditorialImage } from './EditorialImage';

interface PageHeaderProps {
  kicker: string;
  title: string;
  intro: string;
  image?: string;
}

/** Dark banner at the top of every page except the home page. */
export function PageHeader({
  kicker,
  title,
  intro,
  image = '/src/assets/images/adgm_sky_tower_architecture_1796890349562.jpg',
}: PageHeaderProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0B0F17] text-[#F7F5F0]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <EditorialImage
          src={image}
          alt=""
          className="h-full w-full object-cover object-center opacity-40"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/80 to-[#0B0F17]/60"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pb-20 lg:pt-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="text-xs font-medium tracking-wider text-[#C8A96E] sm:text-sm"
          >
            {kicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
            className="font-editorial text-balance-heading mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-[#F7F5F0] sm:text-5xl lg:text-[4rem]"
          >
            {title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
            className="mt-6 h-px w-20 origin-left bg-[#C8A96E] rtl:origin-right"
            aria-hidden="true"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#F7F5F0]/85 sm:text-lg"
          >
            {intro}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
