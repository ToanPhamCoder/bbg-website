import { memo } from 'react';
import { Quote } from 'lucide-react';
import { Card } from '@/components/ui';

function TestimonialCard({ testimonial }) {
  return (
    <Card className="mx-auto h-full max-w-xl">
      <Quote className="text-primary mb-5 h-8 w-8" strokeWidth={1.5} />
      <p className="text-heading mb-8 text-base leading-relaxed font-medium sm:text-lg">
        “{testimonial.quote}”
      </p>
      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          loading="lazy"
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <p className="text-heading font-bold">{testimonial.name}</p>
          <p className="text-paragraph text-sm">{testimonial.company}</p>
        </div>
      </div>
    </Card>
  );
}

export default memo(TestimonialCard);
