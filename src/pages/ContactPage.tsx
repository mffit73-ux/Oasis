import { ContactSection } from '../components/ContactSection';
import { ContactTopics } from '../components/ContactTopics';
import { LocationBand } from '../components/LocationBand';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';
import { IMAGES } from '../config/images';

export function ContactPage() {
  return (
    <PageLayout page="contact" getMeta={(t) => t.contact.meta}>
      {(t, lang) => (
        <>
          <PageHeader
            kicker={t.contact.sectionKicker}
            title={t.contact.sectionTitle}
            intro={t.contact.sectionIntro}
            image={IMAGES.tower}
          />
          <ContactTopics t={t.contact.topics} />
          <ContactSection t={t.contact} lang={lang} />
          <LocationBand t={t.location} address={t.contact.addressFull} />
        </>
      )}
    </PageLayout>
  );
}
