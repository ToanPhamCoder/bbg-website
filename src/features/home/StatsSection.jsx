import { memo } from 'react';
import { motion } from 'framer-motion';
import { Container, SectionTitle } from '@/components/ui';
import { homeStats } from '@/data';
import { staggerContainer, viewportOnce } from '@/utils';
import StatCard from './components/StatCard';

function StatsSection() {
  return (
    <section
      className="section-pad bg-background"
      aria-labelledby="stats-heading"
    >
      <Container>
        <SectionTitle
          eyebrow="Thành tựu"
          title="Số liệu nói lên năng lực của BBG"
          description="Những kết quả đo lường được từ các chiến dịch và dự án đồng hành."
          align="center"
          className="mb-12"
        />

        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {homeStats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(StatsSection);
