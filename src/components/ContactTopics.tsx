import { BadgeCheck, Building2, Landmark, Wallet } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';

const ICONS = [Wallet, BadgeCheck, Landmark, Building2];

/** Short list of subjects above the contact form. */
export function ContactTopics({ t }: { t: TranslationContent['contact']['topics'] }) {
  return (
    <section className="border-b border-[#0B0F17]/12 bg-[#EFECE4] py-14 text-[#0B0F17] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
          {t.title}
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <li key={item.title} className="border-t-2 border-[#C8A96E] pt-5">
                <Icon className="h-6 w-6 text-[#8C6D32]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0B0F17]/75">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
