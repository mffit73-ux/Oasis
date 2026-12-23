import { motion } from 'motion/react';
import { CSSProperties, ReactNode } from 'react';
import { EASE, fadeUp } from '../config/motion';
import { TranslationContent } from '../i18n/translations';

const vars = (values: Record<string, string>) => values as CSSProperties;

/** A dial with no numbers on it: the needle moves slowly from one customer to the next. */
function ScoreDial() {
  const ticks = Array.from({ length: 31 }, (_, index) => -90 + index * 6);
  return (
    <svg viewBox="0 0 320 196" className="w-full" aria-hidden="true">
      {ticks.map((angle, index) => (
        <line
          key={angle}
          x1="160"
          x2="160"
          y1={index % 5 === 0 ? 22 : 28}
          y2="34"
          stroke="#F7F5F0"
          strokeOpacity={index % 5 === 0 ? 0.55 : 0.25}
          strokeWidth="1.5"
          transform={`rotate(${angle} 160 168)`}
        />
      ))}
      <path
        d="M42 168 A118 118 0 0 1 278 168"
        fill="none"
        stroke="#F7F5F0"
        strokeOpacity="0.12"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M42 168 A118 118 0 0 1 278 168"
        fill="none"
        stroke="#C8A96E"
        strokeWidth="10"
        strokeLinecap="round"
        pathLength="100"
        className="dial-arc"
      />
      <g className="dial-needle">
        <line
          x1="160"
          x2="160"
          y1="168"
          y2="76"
          stroke="#DFC592"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <circle cx="160" cy="168" r="11" fill="#0E1420" stroke="#C8A96E" strokeWidth="3" />
    </svg>
  );
}

/** Scorecard design: controls being set to suit the product. */
function DesignArt() {
  const rows = [
    { y: 26, a: '20px', b: '96px', c: '64px' },
    { y: 55, a: '120px', b: '44px', c: '88px' },
    { y: 84, a: '56px', b: '132px', c: '108px' },
  ];
  return (
    <>
      {rows.map((row, index) => (
        <g key={row.y}>
          <line
            x1="40"
            x2="200"
            y1={row.y}
            y2={row.y}
            stroke="#0B0F17"
            strokeOpacity="0.2"
            strokeWidth="2"
          />
          <circle
            cx="40"
            cy={row.y}
            r="8"
            fill={index === 1 ? '#C8A96E' : '#0B0F17'}
            className="score-knob"
            style={vars({ '--a': row.a, '--b': row.b, '--c': row.c })}
          />
        </g>
      ))}
    </>
  );
}

/** Data assessment: scattered points gather into one. */
function DataArt() {
  const dots = [
    [34, 22],
    [28, 78],
    [78, 96],
    [166, 98],
    [210, 72],
    [204, 20],
    [92, 12],
  ];
  return (
    <>
      {dots.map(([x, y], index) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="5"
          fill={index % 2 ? '#C8A96E' : '#0B0F17'}
          className="score-gather"
          style={vars({
            '--dx': `${120 - x}px`,
            '--dy': `${55 - y}px`,
            animationDelay: `${index * 0.35}s`,
          })}
        />
      ))}
      <circle cx="120" cy="55" r="24" fill="#C8A96E" className="score-halo" />
      <circle cx="120" cy="55" r="13" fill="#0B0F17" />
    </>
  );
}

/** Integration: a request goes out and an answer comes back. */
function IntegrationArt() {
  return (
    <>
      <line
        x1="76"
        x2="164"
        y1="44"
        y2="44"
        stroke="#0B0F17"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeDasharray="3 6"
      />
      <line
        x1="76"
        x2="164"
        y1="66"
        y2="66"
        stroke="#0B0F17"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeDasharray="3 6"
      />
      <rect
        x="28"
        y="31"
        width="48"
        height="48"
        rx="10"
        fill="#FFFFFF"
        stroke="#0B0F17"
        strokeWidth="2"
      />
      <path
        d="M40 47h24M40 55h24M40 63h14"
        stroke="#0B0F17"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="164" y="31" width="48" height="48" rx="10" fill="#0B0F17" />
      <path
        d="M178 56l7 7 13-15"
        fill="none"
        stroke="#C8A96E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="score-answer"
      />
      <circle cx="82" cy="44" r="5" fill="#0B0F17" className="score-send" />
      <circle cx="158" cy="66" r="5" fill="#C8A96E" className="score-return" />
    </>
  );
}

/** Monitoring: actual results are drawn over what was expected. */
function MonitoringArt() {
  return (
    <>
      <path d="M28 92H212" stroke="#0B0F17" strokeOpacity="0.2" strokeWidth="2" />
      <path
        d="M28 78 C68 72 84 52 120 48 S178 34 212 20"
        fill="none"
        stroke="#0B0F17"
        strokeOpacity="0.4"
        strokeWidth="2"
        strokeDasharray="4 6"
      />
      <path
        d="M28 82 C58 84 78 44 112 54 S172 30 212 22"
        fill="none"
        stroke="#C8A96E"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength="100"
        className="score-draw"
      />
    </>
  );
}

const ART: ReactNode[] = [
  <DesignArt key="design" />,
  <DataArt key="data" />,
  <IntegrationArt key="integration" />,
  <MonitoringArt key="monitoring" />,
];

/** Credit scoring services: one dial beside four tiles, each with its own small picture. */
export function ScoringShowcase({ t }: { t: TranslationContent['whatWeDo']['scoring'] }) {
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-12">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex flex-col justify-center rounded-3xl bg-[#0E1420] p-8 text-[#F7F5F0] sm:p-10 lg:col-span-5"
      >
        <div className="mx-auto w-full max-w-sm">
          <ScoreDial />
        </div>
        <p className="font-editorial text-balance-heading mt-8 text-center text-2xl font-semibold leading-snug sm:text-3xl">
          {t.dialCaption}
        </p>
      </motion.div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
        {t.items.map((item, index) => (
          <motion.li
            key={item.title}
            {...fadeUp}
            transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
            className="overflow-hidden rounded-3xl bg-white"
          >
            <div className="bg-[#EFECE4] px-4 py-3" aria-hidden="true">
              <svg viewBox="0 0 240 110" className="mx-auto h-28 w-full">
                {ART[index % ART.length]}
              </svg>
            </div>
            <div className="p-6">
              <h3 className="font-editorial text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0B0F17]/75">{item.body}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
