import { memo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import AnimatedCounter from './AnimatedCounter';
import { fadeUp } from '@/utils';

function StatCard({ stat }) {
  return (
    <motion.div variants={fadeUp}>
      <Card className="text-center">
        <AnimatedCounter
          value={stat.value}
          suffix={stat.suffix}
          decimals={stat.decimals || 0}
          className="text-primary mb-2 block text-4xl font-extrabold sm:text-5xl"
        />
        <p className="text-paragraph text-sm font-medium sm:text-base">
          {stat.label}
        </p>
      </Card>
    </motion.div>
  );
}

export default memo(StatCard);
