import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { CORPORATE_EMAIL } from '../config/corporate';
import { PAGE_PATHS } from '../config/navigation';
import { Language, TranslationContent } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  t: TranslationContent['hero'];
  lang: Language;
}

export function HeroSection({ t, lang }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B0F17] text-[#F7F5F0]"
    >
      {/* Full-Bleed Parallax Architectural Background */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: imageY }}
        className="pointer-events-none absolute inset-0 -top-6 -bottom-10"
        aria-hidden="true"
      >
        <EditorialImage
          src="/src/assets/images/hero_abu_dhabi_skyline_1796890346673.jpg"
          alt={t.imageAlt}
          className="h-full w-full object-cover object-center opacity-55"
        />
      </motion.div>

      {/* Measured Contrast Scrim for >= 4.5:1 Text Legibility across LTR and RTL */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/75 to-[#0B0F17]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0B0F17]/35"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8 lg:pb-24 lg:pt-28">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-wider text-[#C8A96E] sm:text-sm"
          >
            {t.kicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-editorial text-balance-heading mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-[#F7F5F0] sm:text-5xl lg:text-[4.25rem]"
          >
            {t.headline}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 h-px w-20 origin-left bg-[#C8A96E]"
            aria-hidden="true"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#F7F5F0]/85 sm:text-lg"
          >
            {t.subheadline}
          </motion.p>

          {/* Primary Actions & Direct Corporate Email */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={PAGE_PATHS.contact}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded bg-[#C8A96E] px-6 py-3 text-sm font-semibold text-[#0B0F17] transition-colors duration-150 hover:bg-[#D8BD88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
            >
              <span>{t.primaryCta}</span>
              <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PAGE_PATHS.activities}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded border border-[#F7F5F0]/30 bg-[#0B0F17]/50 px-6 py-3 text-sm font-medium text-[#F7F5F0] backdrop-blur-xs transition-colors duration-150 hover:border-[#C8A96E] hover:bg-[#0B0F17]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
            >
              {t.secondaryCta}
            </a>

            <a
              href={`mailto:${CORPORATE_EMAIL}`}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap px-2 text-sm font-medium text-[#F7F5F0]/80 transition-colors hover:text-[#C8A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
            >
              <Mail className="h-4 w-4 text-[#C8A96E]" aria-hidden="true" />
              <span className="font-mono-tabular">{CORPORATE_EMAIL}</span>
            </a>
          </motion.div>
        </div>

        {/* Institutional Entity Footing Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 gap-6 border-t border-[#F7F5F0]/15 pt-8 sm:grid-cols-3 sm:gap-8"
        >
          {t.facts.map((fact) => (
            <div key={fact.label}>
              <p className="text-xs font-medium tracking-wider text-[#C8A96E]/90">
                {fact.label}
              </p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#F7F5F0]/90">
                {fact.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
