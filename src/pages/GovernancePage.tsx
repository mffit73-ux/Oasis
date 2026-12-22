import { AdgmPresenceSection } from '../components/AdgmPresenceSection';
import { ContactCta } from '../components/ContactCta';
import { LeadershipStrip } from '../components/LeadershipStrip';
import { LocationBand } from '../components/LocationBand';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';
import { IMAGES } from '../config/images';

export function GovernancePage() {
  return (
    <PageLayout page="governance" getMeta={(t) => t.adgm.meta}>
      {(t, lang) => (
        <>
          <PageHeader
            kicker={t.adgm.sectionKicker}
            title={t.adgm.sectionTitle}
            intro={t.adgm.sectionIntro}
            image={IMAGES.skyline}
          />
          <AdgmPresenceSection t={t.adgm} />
          <LeadershipStrip t={t.leadership} portraitAlt={t.team.portraitAlt} lang={lang} />
          <LocationBand t={t.location} address={t.footer.addressShort} />
          <ContactCta t={t.cta} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
