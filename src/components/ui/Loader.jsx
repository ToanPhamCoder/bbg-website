import { memo } from 'react';
import { cn } from '@/utils';

function Loader({ label = 'Loading…', className = '', fullScreen = false }) {
  return (
    <div
      className={cn(
        'text-ink-muted flex flex-col items-center justify-center gap-3',
        fullScreen && 'min-h-[50vh]',
        className
      )}
      role="status"
      aria-live="polite"
    >
      <span
        className="border-brand-200 border-t-brand-700 h-8 w-8 animate-spin rounded-full border-2"
        aria-hidden="true"
      />
      <span className="text-caption">{label}</span>
    </div>
  );
}

export default memo(Loader);
