import { memo, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils';

function AccordionItem({ item, isOpen, onToggle, idPrefix }) {
  const panelId = `${idPrefix}-panel-${item.id}`;
  const buttonId = `${idPrefix}-button-${item.id}`;

  return (
    <div className="border-border-soft overflow-hidden rounded-[16px] border bg-white">
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="hover:bg-background flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
        >
          <span className="text-heading text-sm font-bold sm:text-base">
            {item.question || item.title}
          </span>
          <ChevronDown
            className={cn(
              'text-primary h-5 w-5 shrink-0 transition-transform duration-300',
              isOpen && 'rotate-180'
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="text-paragraph border-border-soft border-t px-5 py-4 text-sm leading-relaxed">
              {item.answer || item.content}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Accordion({ items = [], allowMultiple = false, className = '' }) {
  const idPrefix = useId();
  const [openIds, setOpenIds] = useState(() =>
    items[0]?.id ? [items[0].id] : []
  );

  const toggle = (id) => {
    setOpenIds((prev) => {
      if (allowMultiple) {
        return prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      }
      return prev.includes(id) ? [] : [id];
    });
  };

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          idPrefix={idPrefix}
          isOpen={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}

export default memo(Accordion);
