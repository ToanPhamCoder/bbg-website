import { Meta } from '@/components/common';
import { PortfolioPageView } from '@/features/portfolio';

function PortfolioPage() {
  return (
    <>
      <Meta
        title="Dự án"
        description="Khám phá portfolio và case study Digital Marketing tiêu biểu của BBG."
        path="/portfolio"
      />
      <PortfolioPageView />
    </>
  );
}

export default PortfolioPage;
