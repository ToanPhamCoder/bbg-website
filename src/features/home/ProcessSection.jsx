import { memo } from 'react';
import { motion } from 'framer-motion';
import { Container, SectionTitle } from '@/components/ui';
import { workingProcess } from '@/data';
import { staggerContainer, viewportOnce } from '@/utils';
import ProcessStep from './components/ProcessStep';

function ProcessSection() {
  return (
    <section
      className="section-pad bg-background"
      aria-labelledby="process-heading"
    >
      <Container>
        <SectionTitle
          eyebrow="Quy trình"
          title="Cách BBG làm việc"
          description="Quy trình rõ ràng giúp dự án đi đúng hướng và tối ưu liên tục theo dữ liệu."
          align="center"
          className="mb-14"
        />

        <motion.div
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {workingProcess.map((step, index) => (
            <ProcessStep
              key={step.id}
              step={step}
              index={index}
              total={workingProcess.length}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(ProcessSection);
