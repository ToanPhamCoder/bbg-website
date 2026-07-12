import { memo, useId, useState } from 'react';
import { cn } from '@/utils';

function Tabs({ tabs = [], defaultValue, className = '', onChange }) {
  const baseId = useId();
  const [active, setActive] = useState(defaultValue || tabs[0]?.id);

  const select = (id) => {
    setActive(id);
    onChange?.(id);
  };

  const current = tabs.find((tab) => tab.id === active) || tabs[0];

  return (
    <div className={cn('w-full', className)}>
      <div
        role="tablist"
        aria-label="Tabs"
        className="border-border-soft bg-background mb-6 flex flex-wrap gap-2 rounded-[16px] border p-2"
      >
        {tabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              className={cn(
                'rounded-[12px] px-4 py-2.5 text-sm font-semibold transition-all duration-300',
                selected
                  ? 'bg-primary shadow-button text-white'
                  : 'text-nav hover:text-primary hover:bg-white'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {current ? (
        <div
          id={`${baseId}-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${current.id}`}
          className="outline-none"
        >
          {current.content}
        </div>
      ) : null}
    </div>
  );
}

export default memo(Tabs);
