import { Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ContactCta } from '../components/ContactCta';
import { LocationBand } from '../components/LocationBand';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';
import { SectionHeader } from '../components/SectionHeader';
import { EASE, fadeUp } from '../config/motion';
import { FOUNDERS, MANAGEMENT, TRACK_RECORD, TeamMember } from '../config/team';
import { Language, TranslationContent } from '../i18n/translations';

/* ------------------------------------------------------------------ Portrait */

interface PortraitProps {
  member: TeamMember;
  alt: string;
  sizeClass: string;
  tone: 'light' | 'dark';
}

/** Circular grayscale portrait with a gold hairline ring; falls back to initials. */
function Portrait({ member, alt, sizeClass, tone }: PortraitProps) {
  const [failed, setFailed] = useState(false);
  const ringOffset = tone === 'dark' ? 'ring-offset-[#0E1420]' : 'ring-offset-[#F7F5F0]';

  return (
    <div
      className={`${sizeClass} shrink-0 overflow-hidden rounded-full ring-1 ring-[#C8A96E]/70 ring-offset-4 ${ringOffset}`}
    >
      {member.photo && !failed ? (
        <img
          src={member.photo}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover grayscale"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B0F17] via-[#131B2B] to-[#1A2233]"
        >
          <span
            dir="ltr"
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-3xl font-semibold tracking-wide text-[#C8A96E]"
          >
            {member.initials}
          </span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ Contact links */

interface MemberLinksProps {
  member: TeamMember;
  name: string;
  t: TranslationContent['team'];
  tone: 'light' | 'dark';
}

function MemberLinks({ member, name, t, tone }: MemberLinksProps) {
  if (!member.linkedin && !member.email) {
    return null;
  }

  const linkClass =
    tone === 'dark'
      ? 'text-[#F7F5F0]/80 hover:text-[#C8A96E]'
      : 'text-[#0B0F17]/80 hover:text-[#8C6D32]';
  const iconClass = tone === 'dark' ? 'text-[#C8A96E]' : 'text-[#8C6D32]';
  const base = `inline-flex min-h-[32px] items-center gap-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E] ${linkClass}`;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
      {member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.linkedinLabel}: ${name}`}
          className={base}
        >
          <Linkedin className={`h-3.5 w-3.5 ${iconClass}`} aria-hidden="true" />
          <span>{t.linkedinLabel}</span>
        </a>
      )}
      {member.email && (
        <a href={`mailto:${member.email}`} aria-label={`${t.emailLabel}: ${name}`} className={base}>
          <Mail className={`h-3.5 w-3.5 ${iconClass}`} aria-hidden="true" />
          <span className="font-mono-tabular" dir="ltr">
            {member.email}
          </span>
        </a>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------- Content */

function TeamContent({ t, lang }: { t: TranslationContent; lang: Language }) {
  const founders = FOUNDERS[lang];
  const management = MANAGEMENT[lang];
  const trackRecord = TRACK_RECORD[lang];

  return (
    <>
      {/* ------------------------------------- Founders & global achievements */}
      <section id={FOUNDERS.id} className="bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="01" title={founders.title} intro={founders.intro} tone="light" />

          <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-14">
            {/* Founder profiles */}
            <div className="space-y-6 lg:sticky lg:top-[182px] lg:col-span-5 lg:self-start">
              {FOUNDERS.members.map((member) => {
                const text = member[lang];
                return (
                  <motion.article
                    key={member.id}
                    {...fadeUp}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex items-center gap-6 rounded border border-[#0B0F17]/12 bg-white p-6"
                  >
                    <Portrait
                      member={member}
                      alt={`${t.team.portraitAlt} ${text.name}`}
                      sizeClass="h-28 w-28 sm:h-32 sm:w-32"
                      tone="light"
                    />
                    <div className="min-w-0">
                      <h3 className="font-editorial text-2xl font-semibold tracking-tight text-[#0B0F17] sm:text-[1.7rem]">
                        {text.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold tracking-wider text-[#8C6D32]">
                        {text.role}
                      </p>
                      {text.bio && (
                        <p className="mt-3 text-sm leading-relaxed text-[#0B0F17]/70">{text.bio}</p>
                      )}
                      <MemberLinks member={member} name={text.name} t={t.team} tone="light" />
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Global achievements */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
              className="lg:col-span-7"
            >
              <h3 className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
                {trackRecord.title}
              </h3>

              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                {TRACK_RECORD.stats.map((stat, index) => (
                  <div
                    key={stat.value}
                    className={`rounded border border-[#0B0F17]/12 bg-white p-6 ${
                      index === 0 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <dt className="sr-only">{stat.value}</dt>
                    <dd>
                      <span
                        dir="ltr"
                        className="font-editorial block text-5xl font-semibold leading-none tracking-tight text-[#0B0F17] rtl:text-right sm:text-6xl"
                      >
                        {stat.value}
                      </span>
                      <span aria-hidden="true" className="mt-4 block h-px w-10 bg-[#C8A96E]" />
                      <span className="mt-4 block text-sm leading-relaxed text-[#0B0F17]/75">
                        {stat[lang]}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10">
                <h4 className="text-xs font-semibold tracking-wider text-[#0B0F17]/60">
                  {trackRecord.venturesTitle}
                </h4>
                <ul className="mt-4 grid grid-cols-2 border-t border-[#0B0F17]/12 sm:grid-cols-4">
                  {TRACK_RECORD.ventures.map((venture) => (
                    <li
                      key={venture}
                      dir="ltr"
                      className="font-editorial border-b border-[#0B0F17]/12 py-3.5 text-lg font-semibold text-[#0B0F17]/85 rtl:text-right"
                    >
                      {venture}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Management team */}
      <section id={MANAGEMENT.id} className="bg-[#0B0F17] py-20 text-[#F7F5F0] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="02" title={management.title} intro={management.intro} tone="dark" />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MANAGEMENT.members.map((member, index) => {
              const text = member[lang];
              return (
                <motion.article
                  key={member.id}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
                  className="flex flex-col rounded border border-[#F7F5F0]/12 bg-[#0E1420] p-6 transition-colors duration-200 hover:border-[#C8A96E]/50"
                >
                  <Portrait
                    member={member}
                    alt={`${t.team.portraitAlt} ${text.name}`}
                    sizeClass="h-32 w-32 sm:h-36 sm:w-36"
                    tone="dark"
                  />
                  <h3 className="font-editorial mt-7 text-2xl font-semibold tracking-tight text-[#F7F5F0]">
                    {text.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-[#C8A96E]">
                    {text.role}
                  </p>
                  {text.bio && (
                    <p className="mt-4 border-t border-[#F7F5F0]/10 pt-4 text-sm leading-relaxed text-[#F7F5F0]/70">
                      {text.bio}
                    </p>
                  )}
                  <MemberLinks member={member} name={text.name} t={t.team} tone="dark" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function TeamPage() {
  return (
    <PageLayout page="team" getMeta={(t) => t.team.meta}>
      {(t, lang) => (
        <>
          <PageHeader kicker={t.team.kicker} title={t.team.title} intro={t.team.intro} />
          <TeamContent t={t} lang={lang} />
          <LocationBand t={t.location} address={t.footer.addressShort} />
          <ContactCta t={t.cta} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
