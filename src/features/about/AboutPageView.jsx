import { memo } from 'react';
import { motion } from 'framer-motion';
import { Eye, Goal } from 'lucide-react';
import {
  Container,
  SectionTitle,
  Card,
  Timeline,
  TeamCard,
  CtaSection,
  PageHero,
} from '@/components/ui';
import { aboutPage } from '@/data';
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '@/utils';
import { iconMap } from '@/features/home/components/iconMap';
import ProcessStep from '@/features/home/components/ProcessStep';

function AboutStory() {
  const { story } = aboutPage;
  return (
    <section className="section-pad bg-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={scaleIn}
          >
            <img
              src={story.image}
              alt="Đội ngũ BBG"
              loading="lazy"
              className="shadow-elevated h-[420px] w-full rounded-[18px] object-cover"
            />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
          >
            <SectionTitle
              eyebrow={story.eyebrow}
              title={story.title}
              description={story.description}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function MissionVision() {
  return (
    <section className="section-pad bg-background">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { ...aboutPage.mission, icon: Goal },
            { ...aboutPage.vision, icon: Eye },
          ].map((item) => (
            <Card key={item.title} hover className="h-full">
              <span className="icon-badge mb-5">
                <item.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h2 className="text-heading mb-3 text-2xl font-extrabold">
                {item.title}
              </h2>
              <p className="text-paragraph leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CoreValues() {
  return (
    <section className="section-pad bg-white">
      <Container>
        <SectionTitle
          eyebrow="Giá trị cốt lõi"
          title="Những nguyên tắc dẫn dắt BBG"
          description="Mỗi dự án đều được vận hành trên nền tảng minh bạch, sáng tạo và hiệu quả."
          align="center"
          className="mb-12"
        />
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {aboutPage.values.map((value) => {
            const Icon = iconMap[value.icon] || iconMap.Sparkles;
            return (
              <motion.div key={value.id} variants={fadeUp}>
                <Card hover className="h-full text-center">
                  <span className="icon-badge mx-auto mb-5">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-heading mb-2 text-lg font-extrabold">
                    {value.title}
                  </h3>
                  <p className="text-paragraph text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}

function AboutTimeline() {
  return (
    <section className="section-pad bg-background">
      <Container size="sm">
        <SectionTitle
          eyebrow="Hành trình"
          title="Timeline phát triển của BBG"
          description="Từ những chiến dịch đầu tiên đến đối tác tăng trưởng toàn diện."
          align="center"
          className="mb-12"
        />
        <Timeline items={aboutPage.timeline} />
      </Container>
    </section>
  );
}

function AboutTeam() {
  return (
    <section className="section-pad bg-white">
      <Container>
        <SectionTitle
          eyebrow="Đội ngũ"
          title="Những người tạo nên BBG"
          description="Đội ngũ đa năng với tư duy chiến lược, sáng tạo và vận hành."
          align="center"
          className="mb-12"
        />
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {aboutPage.team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function AboutProcess() {
  return (
    <section className="section-pad bg-background">
      <Container>
        <SectionTitle
          eyebrow="Quy trình"
          title="Cách chúng tôi làm việc"
          description="Quy trình rõ ràng giúp mọi dự án đi đúng hướng và tối ưu liên tục."
          align="center"
          className="mb-14"
        />
        <motion.div
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {aboutPage.process.map((step, index) => (
            <ProcessStep
              key={step.id}
              step={step}
              index={index}
              total={aboutPage.process.length}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function AboutPageView() {
  return (
    <>
      <PageHero {...aboutPage.hero} />
      <AboutStory />
      <MissionVision />
      <CoreValues />
      <AboutTimeline />
      <AboutTeam />
      <AboutProcess />
      <CtaSection {...aboutPage.cta} />
    </>
  );
}

export default memo(AboutPageView);
export {
  AboutStory,
  MissionVision,
  CoreValues,
  AboutTimeline,
  AboutTeam,
  AboutProcess,
};
