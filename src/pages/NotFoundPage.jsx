import { PageLayout } from '@/layouts';
import { Button, Card } from '@/components/ui';

function NotFoundPage() {
  return (
    <PageLayout
      title="Page not found"
      description="The page you are looking for does not exist or has been moved."
    >
      <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-body text-ink-muted">
          Error 404 — architecture route.
        </p>
        <Button to="/">Back to home</Button>
      </Card>
    </PageLayout>
  );
}

export default NotFoundPage;
