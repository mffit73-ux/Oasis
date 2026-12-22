import { ContactCta } from '../components/ContactCta';
import { CorePillarsSection } from '../components/CorePillarsSection';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';

export function ActivitiesPage() {
  return (
    <PageLayout page="activities" getMeta={(t) => t.pillars.meta}>
      {(t, lang) => (
        <>
          <PageHeader
            kicker={t.pillars.sectionKicker}
            title={t.pillars.sectionTitle}
            intro={t.pillars.sectionIntro}
            image="/src/assets/images/pillar_treasury_planning_1796890348405.jpg"
          />
          <CorePillarsSection t={t.pillars} />
          <ContactCta t={t.cta} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
