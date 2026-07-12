import { memo } from 'react';
import { cn } from '@/utils';

function Card({
  children,
  className = '',
  as: Component = 'article',
  padding = true,
  ...props
}) {
  return (
    <Component
      className={cn(
        'border-border bg-surface shadow-soft rounded-xl border',
        padding && 'p-6',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export default memo(Card);
