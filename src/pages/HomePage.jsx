import {
  WebsiteIntro,
  HeroSection,
  AboutPreview,
  ServicesSection,
  WhyChooseSection,
  StatsSection,
  PortfolioPreview,
  ProcessSection,
  TestimonialsSection,
  CtaBanner,
  ContactPreview,
} from '@/features/home';

function HomePage() {
  return (
    <>
      <WebsiteIntro />
      <HeroSection />
      <AboutPreview />
      <ServicesSection />
      <WhyChooseSection />
      <StatsSection />
      <PortfolioPreview />
      <ProcessSection />
      <TestimonialsSection />
      <CtaBanner />
      <ContactPreview />
    </>
  );
}

export default HomePage;
