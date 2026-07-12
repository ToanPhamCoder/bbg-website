import { Meta } from '@/components/common';
import { AboutPageView } from '@/features/about';

function AboutPage() {
  return (
    <>
      <Meta
        title="Giới thiệu"
        description="Tìm hiểu câu chuyện, sứ mệnh, tầm nhìn và đội ngũ của BBG Marketing Agency."
        path="/about"
      />
      <AboutPageView />
    </>
  );
}

export default AboutPage;
