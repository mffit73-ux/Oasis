import { motion } from 'motion/react';
import { EASE, fadeUp } from '../config/motion';

interface SectionHeaderProps {
  /** Optional number shown before the title. */
  index?: string;
  title: string;
  intro: string;
  tone: 'light' | 'dark';
}

export function SectionHeader({ index, title, intro, tone }: SectionHeaderProps) {
  const dark = tone === 'dark';
  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.45, ease: EASE }}
      className={`grid gap-4 border-b pb-8 lg:grid-cols-12 lg:items-end lg:gap-6 ${
        dark ? 'border-[#F7F5F0]/15' : 'border-[#0B0F17]/15'
      }`}
    >
      <div className="flex items-baseline gap-4 lg:col-span-7">
        {index && (
          <span className="font-editorial text-4xl font-semibold text-[#C8A96E] sm:text-5xl">
            {index}
          </span>
        )}
        <h2
          className={`font-editorial text-balance-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${
            dark ? 'text-[#F7F5F0]' : 'text-[#0B0F17]'
          }`}
        >
          {title}
        </h2>
      </div>
      <p
        className={`text-sm leading-relaxed sm:text-base lg:col-span-5 ${
          dark ? 'text-[#F7F5F0]/75' : 'text-[#0B0F17]/70'
        }`}
      >
        {intro}
      </p>
    </motion.div>
  );
}
