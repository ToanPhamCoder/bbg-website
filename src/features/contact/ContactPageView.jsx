import { memo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Clock3, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { FaFacebookMessenger } from 'react-icons/fa';
import {
  Container,
  SectionTitle,
  PageHero,
  Card,
  Button,
  Badge,
} from '@/components/ui';
import { contactPage } from '@/data';
import { fadeUp, staggerContainer, viewportOnce, cn } from '@/utils';

function ContactInfoCards() {
  const { info } = contactPage;
  const items = [
    {
      id: 'address',
      icon: MapPin,
      label: 'Địa chỉ',
      value: info.address,
    },
    {
      id: 'phone',
      icon: Phone,
      label: 'Hotline',
      value: info.phone,
      href: `tel:${info.phone.replace(/\s/g, '')}`,
    },
    {
      id: 'email',
      icon: Mail,
      label: 'Email',
      value: info.email,
      href: `mailto:${info.email}`,
    },
    {
      id: 'messenger',
      icon: FaFacebookMessenger,
      label: 'Messenger',
      value: info.messenger,
      href: `https://${info.messenger}`,
    },
    {
      id: 'zalo',
      icon: MessageCircle,
      label: 'Zalo',
      value: info.zalo,
      href: `https://${info.zalo}`,
    },
  ];

  return (
    <motion.div
      className="grid gap-4 sm:grid-cols-2"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {items.map((item) => (
        <motion.div key={item.id} variants={fadeUp}>
          <Card className="h-full p-5">
            <span className="icon-badge mb-4">
              <item.icon className="h-5 w-5" />
            </span>
            <p className="text-caption mb-1 text-xs font-semibold tracking-wide uppercase">
              {item.label}
            </p>
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                className="text-heading hover:text-primary font-semibold transition-colors"
              >
                {item.value}
              </a>
            ) : (
              <p className="text-heading font-semibold">{item.value}</p>
            )}
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}

function BusinessHours() {
  return (
    <Card>
      <div className="mb-4 flex items-center gap-3">
        <span className="icon-badge">
          <Clock3 className="h-5 w-5" />
        </span>
        <h3 className="text-heading text-lg font-extrabold">Giờ làm việc</h3>
      </div>
      <ul className="space-y-3">
        {contactPage.info.hours.map((item) => (
          <li
            key={item.day}
            className="border-border-soft flex items-center justify-between gap-4 border-b pb-3 last:border-0 last:pb-0"
          >
            <span className="text-paragraph text-sm">{item.day}</span>
            <span className="text-heading text-sm font-semibold">
              {item.time}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function MapPlaceholder() {
  return (
    <div
      className="border-border-soft from-primary-light to-orange-light shadow-card relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[20px] border bg-gradient-to-br"
      role="img"
      aria-label={contactPage.mapEmbedLabel}
    >
      <div className="absolute inset-0 opacity-30">
        <div className="border-primary/20 absolute top-10 left-10 h-24 w-40 rounded-xl border-2" />
        <div className="border-primary/20 absolute right-16 bottom-14 h-20 w-32 rounded-xl border-2" />
        <div className="border-orange/30 absolute top-1/2 left-1/3 h-16 w-28 -translate-y-1/2 rounded-xl border-2" />
      </div>
      <div className="relative z-10 max-w-sm px-6 text-center">
        <Badge className="mb-3">Google Map Placeholder</Badge>
        <p className="text-heading font-bold">{contactPage.mapEmbedLabel}</p>
        <p className="text-paragraph mt-2 text-sm">
          {contactPage.info.address}
        </p>
      </div>
    </div>
  );
}

function LargeContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      company: '',
      service: '',
      message: '',
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    reset();
  };

  return (
    <Card className="shadow-elevated">
      <div className="mb-6">
        <h2 className="text-heading mb-2 text-2xl font-extrabold">
          Gửi yêu cầu tư vấn
        </h2>
        <p className="text-paragraph text-sm">
          Điền form bên dưới. BBG sẽ liên hệ trong 24 giờ làm việc.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="text-heading mb-2 block text-sm font-semibold"
            >
              Họ và tên
            </label>
            <input
              id="contact-name"
              className={cn('input-field', errors.name && 'border-danger')}
              placeholder="Nguyễn Văn A"
              {...register('name', { required: 'Vui lòng nhập họ tên' })}
            />
            {errors.name ? (
              <p className="text-danger mt-1.5 text-xs">
                {errors.name.message}
              </p>
            ) : null}
          </div>
          <div>
            <label
              htmlFor="contact-phone"
              className="text-heading mb-2 block text-sm font-semibold"
            >
              Số điện thoại
            </label>
            <input
              id="contact-phone"
              className={cn('input-field', errors.phone && 'border-danger')}
              placeholder="0900 000 000"
              {...register('phone', {
                required: 'Vui lòng nhập số điện thoại',
                pattern: {
                  value: /^[0-9+\s()-]{8,15}$/,
                  message: 'Số điện thoại không hợp lệ',
                },
              })}
            />
            {errors.phone ? (
              <p className="text-danger mt-1.5 text-xs">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="text-heading mb-2 block text-sm font-semibold"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              className={cn('input-field', errors.email && 'border-danger')}
              placeholder="ban@congty.com"
              {...register('email', {
                required: 'Vui lòng nhập email',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email không hợp lệ',
                },
              })}
            />
            {errors.email ? (
              <p className="text-danger mt-1.5 text-xs">
                {errors.email.message}
              </p>
            ) : null}
          </div>
          <div>
            <label
              htmlFor="contact-company"
              className="text-heading mb-2 block text-sm font-semibold"
            >
              Công ty
            </label>
            <input
              id="contact-company"
              className="input-field"
              placeholder="Tên công ty"
              {...register('company')}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="text-heading mb-2 block text-sm font-semibold"
          >
            Dịch vụ quan tâm
          </label>
          <select
            id="contact-service"
            className={cn('input-field', errors.service && 'border-danger')}
            {...register('service', { required: 'Vui lòng chọn dịch vụ' })}
          >
            <option value="">Chọn dịch vụ</option>
            <option value="facebook-ads">Facebook Ads</option>
            <option value="tiktok-ads">TikTok Ads</option>
            <option value="affiliate">Affiliate Marketing</option>
            <option value="branding">Branding</option>
            <option value="event">Event Organization</option>
          </select>
          {errors.service ? (
            <p className="text-danger mt-1.5 text-xs">
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="text-heading mb-2 block text-sm font-semibold"
          >
            Nội dung
          </label>
          <textarea
            id="contact-message"
            rows={6}
            className={cn(
              'input-field resize-none',
              errors.message && 'border-danger'
            )}
            placeholder="Chia sẻ mục tiêu và nhu cầu của bạn..."
            {...register('message', {
              required: 'Vui lòng nhập nội dung',
              minLength: { value: 10, message: 'Nội dung tối thiểu 10 ký tự' },
            })}
          />
          {errors.message ? (
            <p className="text-danger mt-1.5 text-xs">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Đang gửi...' : 'Gửi liên hệ'}
            <Send className="h-4 w-4" />
          </Button>
          {submitted ? (
            <p className="text-primary text-sm font-medium" role="status">
              Cảm ơn bạn! BBG đã nhận được yêu cầu.
            </p>
          ) : null}
        </div>
      </form>
    </Card>
  );
}

function ContactPageView() {
  return (
    <>
      <PageHero {...contactPage.hero} align="center" />

      <section className="section-pad bg-white">
        <Container>
          <div className="mb-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="space-y-6">
              <SectionTitle
                eyebrow="Thông tin"
                title="Thông tin doanh nghiệp"
                description="Liên hệ nhanh qua hotline, email, Messenger hoặc Zalo."
              />
              <ContactInfoCards />
              <BusinessHours />
            </div>
            <LargeContactForm />
          </div>

          <SectionTitle
            eyebrow="Bản đồ"
            title="Vị trí văn phòng"
            description="Placeholder bản đồ Google — sẵn sàng gắn embed thật sau."
            className="mb-6"
          />
          <MapPlaceholder />
        </Container>
      </section>
    </>
  );
}

export default memo(ContactPageView);
export { ContactInfoCards, BusinessHours, MapPlaceholder, LargeContactForm };
