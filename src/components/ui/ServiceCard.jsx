import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Card from './Card';
import { fadeUp } from '@/utils';
import { iconMap } from '@/features/home/components/iconMap';

function ServiceCard({ service, className = '' }) {
  const Icon = iconMap[service.icon] || iconMap.Sparkles;

  return (
    <motion.div variants={fadeUp} className={className}>
      <Card hover className="group flex h-full flex-col rounded-[24px]">
        <span className="icon-badge mb-5">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <h3 className="text-heading mb-3 text-xl font-extrabold">
          {service.title}
        </h3>
        <p className="text-paragraph mb-6 flex-1 text-sm leading-relaxed sm:text-base">
          {service.summary || service.description}
        </p>
        <Link
          to={service.href || `/services#${service.id}`}
          className="text-primary hover:bg-primary-light inline-flex w-fit items-center gap-1 rounded-[12px] px-0 py-2 text-sm font-semibold transition-all hover:px-3"
        >
          Xem chi tiết
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Card>
    </motion.div>
  );
}

export default memo(ServiceCard);
