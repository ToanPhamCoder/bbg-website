import { PageLayout } from '@/layouts';
import { Card } from '@/components/ui';
import { placeholderPages } from '@/data';

function HomePage() {
  const content = placeholderPages.home;

  return (
    <PageLayout
      eyebrow="BBG"
      title={content.title}
      description={content.subtitle}
    >
      <Card>
        <p className="text-body text-ink-muted">
          Home feature scaffold. Landing sections will be built later.
        </p>
      </Card>
    </PageLayout>
  );
}

export default HomePage;
