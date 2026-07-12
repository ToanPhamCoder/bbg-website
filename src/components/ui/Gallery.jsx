import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import Modal from './Modal';
import { cn, fadeUp, staggerContainer, viewportOnce } from '@/utils';

function Gallery({ images = [], className = '' }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <motion.div
        className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {images.map((image, index) => (
          <motion.button
            key={image.id || image.src}
            type="button"
            variants={fadeUp}
            onClick={() => setActive(image)}
            className="group shadow-card focus-visible:shadow-focus relative overflow-hidden rounded-[18px]"
            aria-label={`Xem ảnh: ${image.alt || `Gallery ${index + 1}`}`}
          >
            <img
              src={image.src}
              alt={image.alt || ''}
              loading="lazy"
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-56"
            />
            <span className="bg-primary/0 group-hover:bg-primary/20 absolute inset-0 transition-colors" />
          </motion.button>
        ))}
      </motion.div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.alt || 'Hình ảnh dự án'}
        className="max-w-3xl"
      >
        {active ? (
          <img
            src={active.src}
            alt={active.alt || ''}
            className="max-h-[65vh] w-full rounded-[18px] object-cover"
          />
        ) : null}
      </Modal>
    </>
  );
}

export default memo(Gallery);
