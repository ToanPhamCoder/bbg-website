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

const metrics = [
  {
    icon: Megaphone,
    label: 'Chiến dịch đã triển khai',
    value: '48',
  },
  {
    icon: MousePointerClick,
    label: 'Sự hài lòng của khách hàng',
    value: '4.8/5',
  },
  {
    icon: BarChart3,
    label: 'Khách hàng đồng hành',
    value: '2000+',
  },
  {
    icon: TrendingUp,
    label: 'Ngân sách QC đã quản lý',
    value: '₫2.1 tỷ',
  },
];

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="blob bg-primary/25 top-8 right-6 h-40 w-40" />
      <div className="blob bg-orange/20 bottom-10 left-4 h-36 w-36" />

      <motion.div
        className="shadow-elevated relative z-[1] rounded-[28px] border border-white/70 bg-white/70 p-4 backdrop-blur-xl sm:p-6"
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="from-primary-light to-orange-light flex flex-col gap-4 rounded-[22px] bg-gradient-to-br p-4 sm:gap-5 sm:p-5">
          {/* Header highlight — trọng tâm */}
          <div className="shadow-soft rounded-[20px] bg-white p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="icon-badge h-10 w-10 rounded-[14px]">
                <TrendingUp className="h-5 w-5" strokeWidth={2} />
              </span>
            </div>

            <p className="text-primary mb-2 text-[2.5rem] leading-[1.15] font-extrabold tracking-tight sm:text-5xl sm:leading-[1.15]">
              +186% <span className="text-orange"> Tỷ lệ lợi nhuận</span>
            </p>
            <p className="text-paragraph text-sm leading-relaxed">
              Giúp doanh nghiệp tăng trưởng
            </p>
          </div>

          {/* Metric grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {metrics.map((item) => (
              <div
                key={item.label}
                className="shadow-soft flex flex-col rounded-2xl bg-white/95 p-3.5 sm:p-4"
              >
                <item.icon className="text-primary mb-2.5 h-4 w-4 shrink-0" />
                <p className="text-heading mb-1.5 text-xl leading-tight font-extrabold sm:text-2xl">
                  {item.value}
                </p>
                <p className="text-caption text-[11px] leading-snug sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="shadow-card absolute -top-2 right-2 z-[2] rounded-2xl bg-white px-3.5 py-2.5 sm:right-0 sm:px-4 sm:py-3"
        animate={{ y: [0, -10, 0] }}
        transition={floatTransition}
      >
        <p className="text-primary text-base leading-tight font-extrabold sm:text-lg">
          Số liệu
        </p>
      </motion.div>
    </div>
  );
}

export default memo(HeroVisual);
