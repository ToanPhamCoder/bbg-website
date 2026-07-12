import { memo, useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/utils';

function Modal({ open, onClose, title, children, className = '', labelledBy }) {
  const titleId = useId();
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };

    window.addEventListener('keydown', onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.button
            type="button"
            aria-label="Đóng hộp thoại"
            className="absolute inset-0 bg-[#0B1E33]/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy || titleId}
            tabIndex={-1}
            className={cn(
              'shadow-elevated relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[20px] bg-white p-6 outline-none',
              className
            )}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              {title ? (
                <h2
                  id={titleId}
                  className="text-heading text-xl font-extrabold"
                >
                  {title}
                </h2>
              ) : (
                <span id={titleId} className="sr-only">
                  Dialog
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng"
                className="border-border text-nav hover:text-primary hover:bg-primary-light inline-flex h-10 w-10 items-center justify-center rounded-[12px] border transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}

export default memo(Modal);
