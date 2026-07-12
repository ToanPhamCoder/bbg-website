import { memo } from 'react';
import { cn } from '@/utils';

function Card({
  children,
  className = '',
  as: Component = 'article',
  padding = true,
  hover = false,
  ...props
}) {
  return (
    <Component
      className={cn(
        'border-border-soft shadow-card rounded-[20px] border bg-white',
        padding && 'p-6 sm:p-8',
        hover &&
          'hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export default memo(Card);
