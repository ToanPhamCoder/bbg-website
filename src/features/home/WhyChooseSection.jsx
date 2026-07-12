import { memo } from 'react';
import { motion } from 'framer-motion';
import { Container, SectionTitle } from '@/components/ui';
import { whyChoose } from '@/data';
import { staggerContainer, viewportOnce } from '@/utils';
import FeatureCard from './components/FeatureCard';

function WhyChooseSection() {
  return (
    <section
      className="section-pad bg-background"
      aria-labelledby="why-choose-heading"
    >
      <Container>
        <SectionTitle
          eyebrow="Why BBG"
          title="Vì sao doanh nghiệp chọn BBG"
          description="Chúng tôi kết hợp sáng tạo, chiến lược và dữ liệu để tạo lợi thế cạnh tranh dài hạn."
          align="center"
          className="mb-12"
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {whyChoose.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(WhyChooseSection);
