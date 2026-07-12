import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Megaphone,
  MousePointerClick,
  TrendingUp,
} from 'lucide-react';

const floatTransition = {
  duration: 5,
  repeat: Infinity,
  ease: 'easeInOut',
};

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="blob bg-primary/25 top-8 right-6 h-40 w-40" />
      <div className="blob bg-orange/20 bottom-10 left-4 h-36 w-36" />

      <motion.div
        className="shadow-elevated absolute inset-6 rounded-[28px] border border-white/70 bg-white/70 p-6 backdrop-blur-xl sm:inset-8 sm:p-8"
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="from-primary-light to-orange-light flex h-full flex-col justify-between rounded-[22px] bg-gradient-to-br p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="shadow-soft flex items-center gap-3 rounded-2xl bg-white/90 px-3 py-2">
              <span className="icon-badge h-10 w-10 rounded-xl">
                <TrendingUp className="h-5 w-5" />
              </span>
              <div>
                <p className="text-caption text-caption text-xs">Growth</p>
                <p className="text-heading text-sm font-bold">+186% ROAS</p>
              </div>
            </div>
            <span className="bg-orange rounded-full px-3 py-1 text-xs font-semibold text-white">
              Live
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Megaphone, label: 'Campaigns', value: '48' },
              { icon: MousePointerClick, label: 'CTR', value: '3.8%' },
              { icon: BarChart3, label: 'Leads', value: '12.4K' },
              { icon: TrendingUp, label: 'Sales', value: '₫2.1B' },
            ].map((item) => (
              <div
                key={item.label}
                className="shadow-soft rounded-2xl bg-white/90 p-4 backdrop-blur"
              >
                <item.icon className="text-primary mb-3 h-5 w-5" />
                <p className="text-caption text-xs">{item.label}</p>
                <p className="text-heading text-lg font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="shadow-card absolute -top-2 right-2 rounded-2xl bg-white px-4 py-3 sm:right-0"
        animate={{ y: [0, -10, 0] }}
        transition={floatTransition}
      >
        <p className="text-caption text-xs">Conversion</p>
        <p className="text-primary text-lg font-extrabold">+42%</p>
      </motion.div>

      <motion.div
        className="shadow-card absolute bottom-4 -left-1 rounded-2xl bg-white px-4 py-3 sm:left-0"
        animate={{ y: [0, 12, 0] }}
        transition={{ ...floatTransition, duration: 6.5, delay: 0.4 }}
      >
        <p className="text-caption text-xs">Brand Lift</p>
        <p className="text-orange text-lg font-extrabold">+31%</p>
      </motion.div>
    </div>
  );
}

export default memo(HeroVisual);
