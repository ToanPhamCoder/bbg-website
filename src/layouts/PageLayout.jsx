import { memo } from 'react';
import { Container, SectionTitle } from '@/components/ui';
import { cn } from '@/utils';

/**
 * Reusable page frame for feature pages (skeleton only).
 */
function PageLayout({
  title,
  description,
  eyebrow,
  children,
  className = '',
  contentClassName = '',
}) {
  return (
    <section className={cn('py-section', className)}>
      <Container className={cn('space-y-10', contentClassName)}>
        <SectionTitle
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {children}
      </Container>
    </section>
  );
}

export default memo(PageLayout);
