import { memo } from 'react';
import { motion } from 'framer-motion';
import { cn, fadeUp, staggerContainer, viewportOnce } from '@/utils';

function Timeline({ items = [], className = '' }) {
  return (
    <motion.ol
      className={cn('relative space-y-8', className)}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <span
        className="bg-primary/20 absolute top-3 bottom-3 left-5 w-0.5 sm:left-6"
        aria-hidden="true"
      />
      {items.map((item, index) => (
        <motion.li
          key={item.id}
          variants={fadeUp}
          className="relative flex gap-5 pl-1 sm:gap-6"
        >
          <div className="bg-primary shadow-button relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white sm:h-12 sm:w-12">
            {item.year || String(index + 1).padStart(2, '0')}
          </div>
          <div className="border-border-soft shadow-card flex-1 rounded-[20px] border bg-white p-5 sm:p-6">
            {item.label ? (
              <p className="text-primary mb-1 text-xs font-semibold tracking-wide uppercase">
                {item.label}
              </p>
            ) : null}
            <h3 className="text-heading mb-2 text-lg font-extrabold">
              {item.title}
            </h3>
            <p className="text-paragraph text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}

export default memo(Timeline);
