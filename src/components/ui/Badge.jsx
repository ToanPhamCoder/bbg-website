import { memo } from 'react';
import { cn } from '@/utils';

const variants = {
  primary: 'bg-primary-light text-primary',
  orange: 'bg-orange-light text-orange',
  muted: 'bg-background text-paragraph border border-border',
  white: 'bg-white/20 text-white backdrop-blur',
};

function Badge({ children, variant = 'primary', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export default memo(Badge);
