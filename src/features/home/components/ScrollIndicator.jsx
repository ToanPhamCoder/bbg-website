import { memo } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

function ScrollIndicator() {
  return (
    <motion.a
      href="#about-preview"
      className="text-primary absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      aria-label="Cuộn xuống phần giới thiệu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.5 }}
    >
      <span className="text-caption text-xs tracking-wide uppercase">
        Scroll
      </span>
      <motion.span
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="border-primary/20 shadow-soft flex h-10 w-7 items-center justify-center rounded-full border bg-white/70 backdrop-blur"
      >
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </motion.span>
    </motion.a>
  );
}

export default memo(ScrollIndicator);
