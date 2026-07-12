import { memo } from 'react';
import { motion } from 'framer-motion';
import { Container, SectionTitle } from '@/components/ui';
import { homeServices } from '@/data';
import { staggerContainer, viewportOnce } from '@/utils';
import ServiceCard from './components/ServiceCard';

function ServicesSection() {
  return (
    <section
      className="section-pad bg-white"
      aria-labelledby="services-heading"
    >
      <Container>
        <SectionTitle
          eyebrow="Dịch vụ"
          title="Giải pháp Digital Marketing toàn diện"
          description="Năm năng lực cốt lõi giúp thương hiệu tăng trưởng trên mọi kênh số."
          align="center"
          className="mb-12"
          as="h2"
        />

        <motion.div
          className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {homeServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(ServicesSection);
