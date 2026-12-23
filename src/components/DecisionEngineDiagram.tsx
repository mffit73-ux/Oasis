import { Cpu } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';

interface DecisionEngineDiagramProps {
  t: TranslationContent['whatWeDo']['engine'];
}

function DataList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-wider text-[#C8A96E] sm:text-sm">{title}</h3>
      <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-1 max-lg:[&>li:last-child:nth-child(odd)]:col-span-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded border border-[#F7F5F0]/15 bg-[#131B2A] px-4 py-3 text-sm font-medium text-[#F7F5F0]/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const flowClass = 'engine-flow mx-auto h-14 w-px lg:mx-0 lg:h-px lg:w-full';

/** Applicant data goes in, the engine works on it, a decision comes out. */
export function DecisionEngineDiagram({ t }: DecisionEngineDiagramProps) {
  return (
    <div className="grid items-center gap-6 rounded border border-[#F7F5F0]/12 bg-[#0E1420] p-6 sm:p-10 lg:grid-cols-[1fr_4rem_15rem_4rem_1fr] lg:gap-4">
      <DataList title={t.inputsTitle} items={t.inputs} />
      <div aria-hidden="true" className={flowClass} />

      <div className="relative mx-auto flex h-52 w-52 items-center justify-center lg:h-60 lg:w-60">
        <div
          aria-hidden="true"
          className="engine-ring absolute inset-0 rounded-full border border-dashed border-[#C8A96E]/60"
        />
        <div aria-hidden="true" className="engine-pulse absolute inset-4 rounded-full" />
        <div
          aria-hidden="true"
          className="engine-core absolute inset-4 rounded-full border border-[#C8A96E]/30 bg-gradient-to-br from-[#1A2233] to-[#0B0F17]"
        />
        <div className="relative px-8 text-center">
          <Cpu className="mx-auto h-9 w-9 text-[#C8A96E]" aria-hidden="true" />
          <p className="font-editorial mt-3 text-2xl font-semibold leading-tight text-[#F7F5F0]">
            {t.coreLabel}
          </p>
        </div>
      </div>

      <div aria-hidden="true" className={`${flowClass} engine-flow-late`} />
      <DataList title={t.outputsTitle} items={t.outputs} />
    </div>
  );
}
