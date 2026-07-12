import { memo } from 'react';
import { cn } from '@/utils';

function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  as: Heading = 'h2',
}) {
  const alignment =
    align === 'center' ? 'mx-auto items-center text-center' : 'text-left';

  return (
    <div className={cn('flex max-w-2xl flex-col gap-3', alignment, className)}>
      {eyebrow ? (
        <p className="text-caption text-brand-700 font-medium tracking-wide uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="font-display text-headline text-ink text-balance">
        {title}
      </Heading>
      {description ? (
        <p className="text-body text-ink-muted">{description}</p>
      ) : null}
    </div>
  );
}

export default memo(SectionTitle);
