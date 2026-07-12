import { PageLayout } from '@/layouts';
import { Card, Button } from '@/components/ui';
import { placeholderPages } from '@/data';
import { siteConfig } from '@/config';

function ContactPage() {
  const content = placeholderPages.contact;

  return (
    <PageLayout title={content.title} description={content.subtitle}>
      <Card className="space-y-4">
        <p className="text-body text-ink-muted">
          Contact form scaffold. React Hook Form + Spring Boot endpoint TBD.
        </p>
        <p className="text-caption text-ink-subtle">
          {siteConfig.contact.email}
        </p>
        <Button href={`mailto:${siteConfig.contact.email}`}>Email us</Button>
      </Card>
    </PageLayout>
  );
}

export default ContactPage;
