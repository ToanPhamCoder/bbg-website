import { memo } from 'react';
import { cn } from '@/utils';

const sizeMap = {
  sm: 'max-w-[var(--container-narrow)]',
  md: 'max-w-[var(--container-content)]',
  lg: 'max-w-[var(--container-wide)]',
  full: 'max-w-none',
};

function Container({
  children,
  size = 'md',
  className = '',
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-5 sm:px-6 lg:px-8',
        sizeMap[size] || sizeMap.md,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export default memo(Container);
