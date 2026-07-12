import { PageLayout } from '@/layouts';
import { Card } from '@/components/ui';
import { placeholderPages } from '@/data';
import { servicesCatalog } from '@/config';

function ServicesPage() {
  const content = placeholderPages.services;

  return (
    <PageLayout title={content.title} description={content.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2">
        {servicesCatalog.map((service) => (
          <Card key={service.id}>
            <h3 className="font-display text-title mb-2">{service.title}</h3>
            <p className="text-body text-ink-muted">{service.summary}</p>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}

export default ServicesPage;
