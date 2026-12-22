import { ContactCta } from '../components/ContactCta';
import { CorePillarsSection } from '../components/CorePillarsSection';
import { PageHeader } from '../components/PageHeader';
import { PageLayout } from '../components/PageLayout';
import { StepsBand } from '../components/StepsBand';
import { IMAGES } from '../config/images';

export function ActivitiesPage() {
  return (
    <PageLayout page="activities" getMeta={(t) => t.pillars.meta}>
      {(t, lang) => (
        <>
          <PageHeader
            kicker={t.pillars.sectionKicker}
            title={t.pillars.sectionTitle}
            intro={t.pillars.sectionIntro}
            image={IMAGES.atrium}
          />
          <CorePillarsSection t={t.pillars} />
          <StepsBand
            title={t.pillars.flow.title}
            intro={t.pillars.flow.intro}
            steps={t.pillars.flow.steps}
          />
          <ContactCta t={t.cta} lang={lang} />
        </>
      )}
    </PageLayout>
  );
}
