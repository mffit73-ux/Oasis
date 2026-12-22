import { motion } from 'motion/react';
import { EASE, fadeUp } from '../config/motion';
import { ServiceItem } from '../i18n/translations';
import { SectionHeader } from './SectionHeader';

interface StepsBandProps {
  title: string;
  intro: string;
  steps: ServiceItem[];
}

/** Dark band with numbered steps joined by a line. */
export function StepsBand({ title, intro, steps }: StepsBandProps) {
  return (
    <section className="bg-[#0B0F17] py-20 text-[#F7F5F0] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} intro={intro} tone="dark" />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
            >
              <div aria-hidden="true" className="flex items-center gap-4">
                <span className="font-editorial flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C8A96E] text-xl font-semibold text-[#C8A96E]">
                  {index + 1}
                </span>
                <span className="h-px w-full bg-[#C8A96E]/35" />
              </div>
              <h3 className="font-editorial mt-5 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F7F5F0]/75">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
