import { memo } from 'react';
import { motion } from 'framer-motion';
import Container from './Container';
import Button from './Button';
import { fadeUp, staggerContainer, viewportOnce } from '@/utils';

function CtaSection({ title, description, button, className = '' }) {
  return (
    <section className={`section-pad ${className}`}>
      <Container>
        <motion.div
          className="gradient-cta shadow-elevated relative overflow-hidden rounded-[24px] px-6 py-14 text-center sm:px-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="blob -top-10 right-10 h-40 w-40 bg-white/10" />
          <motion.h2
            variants={fadeUp}
            className="relative mb-4 text-3xl font-extrabold text-white sm:text-4xl"
          >
            {title}
          </motion.h2>
          {description ? (
            <motion.p
              variants={fadeUp}
              className="relative mx-auto mb-8 max-w-2xl text-base text-white/85 sm:text-lg"
            >
              {description}
            </motion.p>
          ) : null}
          {button ? (
            <motion.div variants={fadeUp} className="relative">
              <Button to={button.to} variant="white" size="lg">
                {button.label}
              </Button>
            </motion.div>
          ) : null}
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(CtaSection);
