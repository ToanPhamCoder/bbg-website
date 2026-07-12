import { PageLayout } from '@/layouts';
import { Card } from '@/components/ui';
import { placeholderPages } from '@/data';

function AboutPage() {
  const content = placeholderPages.about;

  return (
    <PageLayout title={content.title} description={content.subtitle}>
      <Card>
        <p className="text-body text-ink-muted">
          About feature scaffold. Content blocks TBD.
        </p>
      </Card>
    </PageLayout>
  );
}

export default AboutPage;
