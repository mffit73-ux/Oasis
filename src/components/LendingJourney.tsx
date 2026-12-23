import { Banknote, Cpu, FileText, Inbox, PencilRuler, ShieldCheck } from 'lucide-react';
import { CSSProperties } from 'react';
import { IMAGES } from '../config/images';
import { TranslationContent } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';

interface LendingJourneyProps {
  t: Pick<TranslationContent['whatWeDo']['lending'], 'stepsTitle' | 'steps'>;
  /** Shows the icons and titles only, for the home page. */
  compact?: boolean;
}

const STEP_ICONS = [FileText, PencilRuler, Inbox, Cpu, Banknote, ShieldCheck];

/** The six lending steps as one path: a light travels from the first policy to settlement. */
export function LendingJourney({ t, compact = false }: LendingJourneyProps) {
  return (
    <div className="relative overflow-hidden rounded border border-[#F7F5F0]/12 bg-[#0E1420] p-6 text-[#F7F5F0] sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <EditorialImage
          src={IMAGES.skyline}
          alt=""
          className="slow-drift h-full w-full object-cover opacity-25"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[#0E1420] via-[#0E1420]/85 to-[#0E1420]/60" />
      </div>

      <h3 className="relative text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">
        {t.stepsTitle}
      </h3>

      <ol className="relative mt-8 xl:grid xl:grid-cols-6 xl:gap-x-6">
        {t.steps.map((step, index) => {
          const Icon = STEP_ICONS[index % STEP_ICONS.length];
          return (
            <li
              key={step.title}
              style={{ '--i': index } as CSSProperties}
              className={`relative flex gap-5 pb-9 last:pb-0 xl:grid xl:grid-rows-subgrid xl:gap-x-0 xl:pb-0 ${
                compact ? 'xl:row-span-2' : 'xl:row-span-3'
              }`}
            >
              {index < t.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="journey-line absolute bottom-0 start-6 top-12 w-px xl:bottom-auto xl:start-12 xl:top-6 xl:h-px xl:w-[calc(100%-1.5rem)]"
                />
              )}
              <span aria-hidden="true" className="relative h-12 w-12 shrink-0">
                <span className="journey-ring absolute inset-0 rounded-full" />
                <span className="journey-node absolute inset-0 flex items-center justify-center rounded-full border">
                  <Icon className="h-5 w-5" />
                </span>
              </span>
              <div className={compact ? 'self-center xl:contents' : 'pt-1.5 xl:contents'}>
                <h4 className="journey-title font-editorial text-xl font-semibold leading-snug tracking-tight xl:mt-5">
                  {step.title}
                </h4>
                {!compact && (
                  <p className="mt-2 text-sm leading-relaxed text-[#F7F5F0]/75">{step.body}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
