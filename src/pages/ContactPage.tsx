import { ContactSection } from '../components/ContactSection';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';

export function ContactPage() {
  return (
    <PageLayout page="contact" getMeta={(t) => t.contact.meta}>
      {(t, lang) => (
        <>
          <PageHeader
            kicker={t.contact.sectionKicker}
            title={t.contact.sectionTitle}
            intro={t.contact.sectionIntro}
            image="/src/assets/images/pillar_cash_liquidity_1796890348327.jpg"
          />
          <ContactSection t={t.contact} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
