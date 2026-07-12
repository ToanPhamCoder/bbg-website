import { memo } from 'react';
import { cn } from '@/utils';

function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  as: Heading = 'h2',
  id,
  tone = 'default',
}) {
  const alignment =
    align === 'center' ? 'mx-auto items-center text-center' : 'text-left';
  const isLight = tone === 'light';

  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', alignment, className)}>
      {eyebrow ? (
        <p
          className={cn(
            'text-sm font-semibold tracking-[0.14em] uppercase',
            isLight ? 'text-white/80' : 'text-primary'
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cn(
          'text-headline text-balance',
          isLight ? 'text-white' : 'text-heading'
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            'text-base leading-relaxed sm:text-lg',
            isLight ? 'text-white/85' : 'text-paragraph'
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default memo(SectionTitle);
