import { ContactCta } from '../components/ContactCta';
import { HeroSection } from '../components/HeroSection';
import { HomeActivities } from '../components/HomeActivities';
import { HomeServices } from '../components/HomeServices';
import { LeadershipStrip } from '../components/LeadershipStrip';
import { LocationBand } from '../components/LocationBand';
import { PageLayout } from '../components/PageLayout';

export function HomePage() {
  return (
    <PageLayout page="home" getMeta={(t) => t.meta}>
      {(t, lang) => (
        <>
          <HeroSection t={t.hero} lang={lang} />
          <HomeServices
            t={t.home.services}
            lending={t.whatWeDo.lending}
            engine={t.whatWeDo.engine}
            lang={lang}
          />
          <HomeActivities t={t.home.activities} pillars={t.pillars.items} lang={lang} />
          <LeadershipStrip t={t.leadership} portraitAlt={t.team.portraitAlt} lang={lang} />
          <LocationBand t={t.location} address={t.footer.addressShort} />
          <ContactCta t={t.cta} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
