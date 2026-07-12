import { memo } from 'react';
import { motion } from 'framer-motion';
import { Container, Button, SectionTitle } from '@/components/ui';
import { portfolioPreview } from '@/data';
import { staggerContainer, viewportOnce } from '@/utils';
import PortfolioCard from './components/PortfolioCard';

function PortfolioPreview() {
  return (
    <section
      className="section-pad bg-white"
      aria-labelledby="portfolio-heading"
    >
      <Container>
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow="Portfolio"
            title="Dự án tiêu biểu"
            description="Một số case study thể hiện tư duy chiến lược và khả năng triển khai của BBG."
          />
          <Button to="/portfolio" variant="secondary">
            Xem tất cả dự án
          </Button>
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {portfolioPreview.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(PortfolioPreview);
