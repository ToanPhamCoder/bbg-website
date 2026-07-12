import { memo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import {
  Container,
  SectionTitle,
  ServiceCard,
  Card,
  Badge,
  FAQ,
  Button,
  PageHero,
  CtaSection,
  Tabs,
} from '@/components/ui';
import { servicesPage } from '@/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/utils';

function ServicesOverview() {
  return (
    <section className="section-pad bg-white">
      <Container>
        <SectionTitle
          eyebrow="Tổng quan"
          title="Năng lực dịch vụ của BBG"
          description="Mỗi dịch vụ được thiết kế để giải quyết một mắt xích quan trọng trong hành trình tăng trưởng."
          align="center"
          className="mb-12"
        />
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {servicesPage.overview.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function ServiceDetailSection({ service }) {
  const tabItems = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <p className="text-paragraph leading-relaxed">{service.overview}</p>
      ),
    },
    {
      id: 'benefits',
      label: 'Benefits',
      content: (
        <ul className="space-y-3">
          {service.benefits.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle2 className="text-primary mt-0.5 h-5 w-5 shrink-0" />
              <span className="text-paragraph text-sm sm:text-base">
                {item}
              </span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'workflow',
      label: 'Workflow',
      content: (
        <ol className="space-y-3">
          {service.workflow.map((step, index) => (
            <li
              key={step}
              className="border-border-soft bg-background flex items-start gap-3 rounded-[14px] border p-4"
            >
              <span className="bg-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                {index + 1}
              </span>
              <span className="text-heading pt-1 text-sm font-semibold sm:text-base">
                {step}
              </span>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'pricing',
      label: 'Pricing',
      content: (
        <Card className="bg-primary-light border-transparent">
          <Badge className="mb-3">Pricing Placeholder</Badge>
          <p className="text-heading mb-2 text-2xl font-extrabold">
            {service.pricing.starter}
          </p>
          <p className="text-paragraph text-sm">{service.pricing.note}</p>
        </Card>
      ),
    },
  ];

  return (
    <section
      id={service.id}
      className="section-pad odd:bg-background scroll-mt-28 even:bg-white"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Chi tiết dịch vụ"
              title={service.title}
              description={service.overview}
            />
            <Button to="/contact" className="shrink-0">
              Tư vấn {service.title}
            </Button>
          </div>

          <Tabs tabs={tabItems} className="mb-10" />

          <FAQ
            items={service.faqs}
            title={`FAQ về ${service.title}`}
            description="Những câu hỏi phổ biến trước khi bắt đầu."
            align="left"
          />

          <div className="mt-8">
            <Button to="/contact" variant="secondary">
              Nhận đề xuất cho {service.title}
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function ServicesPageView() {
  return (
    <>
      <PageHero {...servicesPage.hero} />
      <ServicesOverview />
      {servicesPage.details.map((service) => (
        <ServiceDetailSection key={service.id} service={service} />
      ))}
      <CtaSection {...servicesPage.cta} />
    </>
  );
}

export default memo(ServicesPageView);
export { ServicesOverview, ServiceDetailSection };
