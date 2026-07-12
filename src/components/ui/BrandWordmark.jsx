import { memo } from 'react';
import { siteConfig } from '@/config';
import { cn } from '@/utils';

/**
 * BBG wordmark matching brand identity:
 * DIGITAL (orange) / BBG (primary blue) / MARKETING (orange)
 */
function BrandWordmark({ className = '', size = 'md' }) {
  const { top, main, bottom } = siteConfig.brand;

  const sizes = {
    sm: {
      wrap: 'gap-0.5',
      sub: 'text-[7px] tracking-[0.28em]',
      main: 'text-[1.35rem] leading-[0.9]',
    },
    md: {
      wrap: 'gap-0.5',
      sub: 'text-[8px] tracking-[0.32em]',
      main: 'text-[1.7rem] leading-[0.88]',
    },
    lg: {
      wrap: 'gap-1',
      sub: 'text-[10px] tracking-[0.34em]',
      main: 'text-[2.15rem] leading-[0.88]',
    },
  };

  const s = sizes[size] || sizes.md;

  return (
    <span
      className={cn(
        'inline-flex flex-col justify-center select-none',
        s.wrap,
        className
      )}
      aria-hidden="true"
    >
      <span
        className={cn('text-orange font-serif font-semibold uppercase', s.sub)}
      >
        {top}
      </span>
      <span
        className={cn('text-primary font-black uppercase', s.main)}
        style={{
          fontFamily: "'Be Vietnam Pro', ui-sans-serif, system-ui, sans-serif",
          letterSpacing: '-0.04em',
          fontWeight: 800,
        }}
      >
        {main}
      </span>
      <span
        className={cn(
          'text-orange pl-3 font-serif font-semibold uppercase',
          s.sub
        )}
      >
        {bottom}
      </span>
    </span>
  );
}

export default memo(BrandWordmark);
