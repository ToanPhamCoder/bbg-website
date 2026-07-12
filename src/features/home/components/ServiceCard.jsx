import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { fadeUp } from '@/utils';
import { iconMap } from './iconMap';

function ServiceCard({ service }) {
  const Icon = iconMap[service.icon] || iconMap.Sparkles;

  return (
    <motion.div variants={fadeUp} className="h-full">
      <Card hover className="group flex h-full flex-col rounded-[24px]">
        <span className="icon-badge mb-5">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <h3 className="text-heading mb-3 text-xl font-extrabold">
          {service.title}
        </h3>
        <p className="text-paragraph mb-6 flex-1 text-sm leading-relaxed sm:text-base">
          {service.description}
        </p>
        <Button
          to={`/services#${service.id}`}
          variant="ghost"
          size="sm"
          className="text-primary hover:bg-primary-light w-fit px-0 hover:px-3"
        >
          Learn More
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Button>
      </Card>
    </motion.div>
  );
}

export default memo(ServiceCard);
