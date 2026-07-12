import { memo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { cn } from '@/utils';

function ContactForm() {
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
      message: '',
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitted(true);
    reset();
  };

  return (
    <Card className="shadow-elevated">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="text-heading mb-2 block text-sm font-semibold"
            >
              Họ và tên
            </label>
            <input
              id="name"
              type="text"
              className={cn('input-field', errors.name && 'border-danger')}
              placeholder="Nguyễn Văn A"
              {...register('name', {
                required: 'Vui lòng nhập họ tên',
                minLength: { value: 2, message: 'Họ tên quá ngắn' },
              })}
            />
            {errors.name ? (
              <p className="text-danger mt-1.5 text-xs">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="text-heading mb-2 block text-sm font-semibold"
            >
              Số điện thoại
            </label>
            <input
              id="phone"
              type="tel"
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

        <div>
          <label
            htmlFor="email"
            className="text-heading mb-2 block text-sm font-semibold"
          >
            Email
          </label>
          <input
            id="email"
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
            <p className="text-danger mt-1.5 text-xs">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="message"
            className="text-heading mb-2 block text-sm font-semibold"
          >
            Nội dung
          </label>
          <textarea
            id="message"
            rows={5}
            className={cn(
              'input-field resize-none',
              errors.message && 'border-danger'
            )}
            placeholder="Chia sẻ mục tiêu tăng trưởng của bạn..."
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
            {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu'}
            <Send className="h-4 w-4" />
          </Button>
          {submitted ? (
            <p className="text-primary text-sm font-medium" role="status">
              Cảm ơn bạn! BBG sẽ liên hệ sớm.
            </p>
          ) : null}
        </div>
      </form>
    </Card>
  );
}

export default memo(ContactForm);
