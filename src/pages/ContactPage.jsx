import { Meta } from '@/components/common';
import { ContactPageView } from '@/features/contact';

function ContactPage() {
  return (
    <>
      <Meta
        title="Liên hệ"
        description="Liên hệ BBG qua hotline, email, Messenger, Zalo hoặc form tư vấn."
        path="/contact"
      />
      <ContactPageView />
    </>
  );
}

export default ContactPage;
