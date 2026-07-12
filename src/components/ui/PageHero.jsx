import { memo } from 'react';
import { motion } from 'framer-motion';
import Container from './Container';
import Button from './Button';
import Badge from './Badge';
import { fadeUp, staggerContainer } from '@/utils';
import { cn } from '@/utils';

function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  className = '',
  align = 'center',
}) {
  const centered = align === 'center';

  return (
    <section
      className={cn(
        'gradient-hero border-border-soft relative overflow-hidden border-b',
        className
      )}
    >
      <div className="blob bg-primary/15 -top-16 -left-10 h-56 w-56" />
      <div className="blob bg-orange/10 top-20 -right-10 h-64 w-64" />

      <Container
        className={cn(
          'relative py-16 sm:py-20 lg:py-24',
          centered && 'text-center'
        )}
      >
        <motion.div
          className={cn('max-w-3xl', centered && 'mx-auto')}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {eyebrow ? (
            <motion.div
              variants={fadeUp}
              className={cn(centered && 'flex justify-center')}
            >
              <Badge className="mb-5">{eyebrow}</Badge>
            </motion.div>
          ) : null}
          <motion.h1
            variants={fadeUp}
            className="text-display text-heading mb-5 text-balance"
          >
            {title}
          </motion.h1>
          {description ? (
            <motion.p
              variants={fadeUp}
              className="text-paragraph mb-8 text-base leading-relaxed sm:text-lg"
            >
              {description}
            </motion.p>
          ) : null}
          {(primaryCta || secondaryCta) && (
            <motion.div
              variants={fadeUp}
              className={cn(
                'flex flex-col gap-3 sm:flex-row',
                centered && 'justify-center'
              )}
            >
              {primaryCta ? (
                <Button to={primaryCta.to} size="lg">
                  {primaryCta.label}
                </Button>
              ) : null}
              {secondaryCta ? (
                <Button to={secondaryCta.to} variant="secondary" size="lg">
                  {secondaryCta.label}
                </Button>
              ) : null}
            </motion.div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}

export default memo(PageHero);
