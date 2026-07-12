import { PageLayout } from '@/layouts';
import { Card } from '@/components/ui';
import { placeholderPages } from '@/data';

function PortfolioPage() {
  const content = placeholderPages.portfolio;

  return (
    <PageLayout title={content.title} description={content.subtitle}>
      <Card>
        <p className="text-body text-ink-muted">
          Portfolio feature scaffold. Case studies TBD.
        </p>
      </Card>
    </PageLayout>
  );
}

export default PortfolioPage;
