import { memo } from 'react';
import { motion } from 'framer-motion';
import { Container, Button } from '@/components/ui';
import { ctaBanner } from '@/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/utils';

function CtaBanner() {
  return (
    <section className="section-pad" aria-labelledby="cta-heading">
      <Container>
        <motion.div
          className="gradient-cta shadow-elevated relative overflow-hidden rounded-[24px] px-6 py-14 text-center sm:px-12 sm:py-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="blob -top-10 right-10 h-40 w-40 bg-white/10" />
          <div className="blob -bottom-12 left-8 h-44 w-44 bg-white/10" />

          <motion.h2
            id="cta-heading"
            variants={fadeUp}
            className="relative mb-4 text-3xl font-extrabold text-white sm:text-4xl"
          >
            {ctaBanner.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="relative mx-auto mb-8 max-w-2xl text-base text-white/85 sm:text-lg"
          >
            {ctaBanner.description}
          </motion.p>
          <motion.div variants={fadeUp} className="relative">
            <Button to={ctaBanner.button.to} variant="white" size="lg">
              {ctaBanner.button.label}
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(CtaBanner);
