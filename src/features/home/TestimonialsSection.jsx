import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container, SectionTitle } from '@/components/ui';
import { testimonials } from '@/data';
import TestimonialCard from './components/TestimonialCard';

function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const goTo = (next) => {
    setIndex((next + testimonials.length) % testimonials.length);
  };

  return (
    <section
      className="section-pad gradient-primary relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="blob top-0 right-10 h-56 w-56 bg-white/10" />
      <div className="blob bottom-0 left-10 h-48 w-48 bg-white/10" />

      <Container className="relative">
        <SectionTitle
          eyebrow="Testimonials"
          title="Khách hàng nói gì về BBG"
          description="Những phản hồi chân thực từ doanh nghiệp đã đồng hành cùng chúng tôi."
          align="center"
          className="mb-12"
          tone="light"
        />

        <div className="relative mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[index].id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <TestimonialCard testimonial={testimonials[index]} />
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Đánh giá trước"
              onClick={() => goTo(index - 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Chuyển đến đánh giá ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? 'w-8 bg-white' : 'w-2.5 bg-white/40'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Đánh giá tiếp"
              onClick={() => goTo(index + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default memo(TestimonialsSection);
