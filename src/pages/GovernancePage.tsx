import { AdgmPresenceSection } from '../components/AdgmPresenceSection';
import { ContactCta } from '../components/ContactCta';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';

export function GovernancePage() {
  return (
    <PageLayout page="governance" getMeta={(t) => t.adgm.meta}>
      {(t, lang) => (
        <>
          <PageHeader
            kicker={t.adgm.sectionKicker}
            title={t.adgm.sectionTitle}
            intro={t.adgm.sectionIntro}
          />
          <AdgmPresenceSection t={t.adgm} />
          <ContactCta t={t.cta} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
