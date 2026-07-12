import { memo } from 'react';
import { motion } from 'framer-motion';
import { Eye, Goal } from 'lucide-react';
import { Container, Button, SectionTitle, Card } from '@/components/ui';
import { aboutPreview } from '@/data';
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '@/utils';

function AboutPreview() {
  return (
    <section
      id="about-preview"
      className="section-pad bg-background"
      aria-labelledby="about-preview-heading"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={scaleIn}
            className="relative"
          >
            <div className="blob bg-primary/20 top-6 -left-4 h-40 w-40" />
            <img
              src={aboutPreview.image}
              alt="Đội ngũ BBG làm việc chiến lược marketing"
              loading="lazy"
              className="shadow-elevated relative z-10 h-[420px] w-full rounded-[18px] object-cover sm:h-[480px]"
            />
            <Card className="shadow-card-hover absolute right-4 bottom-4 z-20 max-w-[220px] p-4 sm:right-6 sm:bottom-6">
              <p className="text-primary text-2xl font-extrabold">6+</p>
              <p className="text-paragraph text-sm">
                năm đồng hành tăng trưởng thương hiệu
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp}>
              <SectionTitle
                eyebrow={aboutPreview.eyebrow}
                title={aboutPreview.title}
                description={aboutPreview.story}
                className="mb-8"
                as="h2"
                id="about-preview-heading"
              />
            </motion.div>

            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <motion.div variants={fadeUp}>
                <Card className="h-full p-5">
                  <span className="icon-badge mb-4">
                    <Goal className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-heading mb-2 font-extrabold">
                    {aboutPreview.mission.title}
                  </h3>
                  <p className="text-paragraph text-sm leading-relaxed">
                    {aboutPreview.mission.description}
                  </p>
                </Card>
              </motion.div>
              <motion.div variants={fadeUp}>
                <Card className="h-full p-5">
                  <span className="icon-badge mb-4">
                    <Eye className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-heading mb-2 font-extrabold">
                    {aboutPreview.vision.title}
                  </h3>
                  <p className="text-paragraph text-sm leading-relaxed">
                    {aboutPreview.vision.description}
                  </p>
                </Card>
              </motion.div>
            </div>

            <motion.div variants={fadeUp}>
              <Button to={aboutPreview.cta.to} variant="secondary">
                {aboutPreview.cta.label}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default memo(AboutPreview);
