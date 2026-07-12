import { memo } from 'react';
import { motion } from 'framer-motion';
import { Container, Button } from '@/components/ui';
import { heroContent } from '@/data';
import { fadeUp, staggerContainer } from '@/utils';
import HeroVisual from './components/HeroVisual';
import ScrollIndicator from './components/ScrollIndicator';

function HeroSection() {
  return (
    <section
      className="gradient-hero relative overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="blob bg-primary/20 -top-24 -left-16 h-72 w-72" />
      <div className="blob bg-primary/10 top-1/3 -right-20 h-80 w-80" />
      <div className="blob bg-orange/15 bottom-0 left-1/3 h-64 w-64" />

      <Container className="relative grid min-h-[calc(100vh-4.5rem)] items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <motion.div
          className="relative z-10"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="text-primary mb-4 text-sm font-semibold tracking-[0.16em] uppercase"
          >
            {heroContent.eyebrow}
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="text-display text-heading mb-6 max-w-xl text-balance"
          >
            {heroContent.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-paragraph mb-8 max-w-lg text-base leading-relaxed sm:text-lg"
          >
            {heroContent.subtitle}
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button to={heroContent.primaryCta.to} size="lg">
              {heroContent.primaryCta.label}
            </Button>
            <Button
              to={heroContent.secondaryCta.to}
              variant="secondary"
              size="lg"
            >
              {heroContent.secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>

        <div className="relative z-10">
          <HeroVisual />
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}

export default memo(HeroSection);
