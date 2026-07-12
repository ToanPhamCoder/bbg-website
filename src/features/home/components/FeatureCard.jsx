import { memo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { fadeUp } from '@/utils';
import { iconMap } from './iconMap';

function FeatureCard({ feature, index }) {
  const Icon = iconMap[feature.icon] || iconMap.Sparkles;

  return (
    <motion.div variants={fadeUp}>
      <Card hover className="h-full">
        <div className="mb-5 flex items-center justify-between">
          <span className="icon-badge">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <span className="text-primary/20 text-3xl font-extrabold">
            0{index + 1}
          </span>
        </div>
        <h3 className="text-heading mb-2 text-lg font-extrabold">
          {feature.title}
        </h3>
        <p className="text-paragraph text-sm leading-relaxed">
          {feature.description}
        </p>
      </Card>
    </motion.div>
  );
}

export default memo(FeatureCard);
