import { ContactCta } from '../components/ContactCta';
import { HeroSection } from '../components/HeroSection';
import { OverviewSection } from '../components/OverviewSection';
import { PageLayout } from '../components/PageLayout';

export function HomePage() {
  return (
    <PageLayout page="home" getMeta={(t) => t.meta}>
      {(t, lang) => (
        <>
          <HeroSection t={t.hero} lang={lang} />
          <OverviewSection t={t.overview} lang={lang} />
          <ContactCta t={t.cta} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
