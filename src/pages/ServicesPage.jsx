import { Meta } from '@/components/common';
import { ServicesPageView } from '@/features/services';

function ServicesPage() {
  return (
    <>
      <Meta
        title="Dịch vụ"
        description="Facebook Ads, TikTok Ads, Affiliate, Branding và Event Organization từ BBG."
        path="/services"
      />
      <ServicesPageView />
    </>
  );
}

export default ServicesPage;
