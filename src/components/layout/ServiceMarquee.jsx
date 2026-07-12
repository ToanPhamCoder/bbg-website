import { memo, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';
import { Megaphone, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { marqueeServices } from '@/data';
import { useMediaQuery } from '@/hooks';
import { cn } from '@/utils';

const iconMap = {
  Megaphone,
  ShoppingCart,
  Users,
  TrendingUp,
};

function MarqueeItem({ service }) {
  const Icon = iconMap[service.icon] || Megaphone;

  return (
    <div className="flex shrink-0 items-center gap-2.5 px-1">
      <span className="bg-primary-light text-primary flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] md:h-8 md:w-8 md:rounded-[12px]">
        <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.8} />
      </span>
      <span className="text-heading text-xs font-semibold tracking-[-0.01em] whitespace-nowrap md:text-[13px]">
        {service.title}
      </span>
    </div>
  );
}

function MarqueeSeparator() {
  return (
    <span className="mx-4 flex shrink-0 items-center md:mx-6" aria-hidden="true">
      <span className="bg-primary/20 h-1 w-1 rounded-full" />
      <span className="from-primary/25 via-primary/10 mx-2 h-px w-6 bg-gradient-to-r to-transparent md:w-10" />
    </span>
  );
}

function MarqueeSequence({ services, inert = false }) {
  return (
    <div className="flex items-center" aria-hidden={inert ? true : undefined}>
      {services.map((service) => (
        <div key={service.id} className="flex items-center">
          <MarqueeItem service={service} />
          <MarqueeSeparator />
        </div>
      ))}
    </div>
  );
}

/**
 * Display-only services ticker — showcase nổi bật, không tương tác.
 */
function ServiceMarquee() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const loopDuration = isMobile ? 30 : 40;

  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (!track) return;

    const sequenceWidth = track.scrollWidth / 2;
    if (!sequenceWidth) return;

    const pixelsPerMs = sequenceWidth / (loopDuration * 1000);
    let next = x.get() - pixelsPerMs * delta;

    if (Math.abs(next) >= sequenceWidth) {
      next += sequenceWidth;
    }

    x.set(next);
  });

  return (
    <aside
      className={cn(
        'relative border-y border-[#EAF2FF] bg-white/90 backdrop-blur-md',
        'shadow-[0_4px_20px_rgba(18,150,219,0.06)]'
      )}
      aria-label="Dịch vụ nổi bật của BBG"
    >
      <div
        className="from-white pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r to-transparent md:w-16"
        aria-hidden="true"
      />
      <div
        className="from-white pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l to-transparent md:w-16"
        aria-hidden="true"
      />

      <div className="relative mx-auto h-11 max-w-[1400px] overflow-hidden md:h-12">
        <p className="sr-only">
          {marqueeServices.map((item) => item.title).join('. ')}
        </p>

        <div className="pointer-events-none flex h-full select-none items-center">
          <motion.div
            ref={trackRef}
            className="flex w-max items-center will-change-transform"
            style={{ x }}
            role="presentation"
          >
            <MarqueeSequence services={marqueeServices} />
            <MarqueeSequence services={marqueeServices} inert />
          </motion.div>
        </div>
      </div>
    </aside>
  );
}

export default memo(ServiceMarquee);
