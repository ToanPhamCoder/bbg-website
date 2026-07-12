import { memo } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Container, SectionTitle } from '@/components/ui';
import { contactPreview } from '@/data';
import { siteConfig } from '@/config';
import { fadeUp, staggerContainer, viewportOnce } from '@/utils';
import ContactForm from './components/ContactForm';

function ContactPreview() {
  return (
    <section
      id="contact-preview"
      className="section-pad bg-white"
      aria-labelledby="contact-preview-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeUp}>
              <SectionTitle
                eyebrow={contactPreview.eyebrow}
                title={contactPreview.title}
                description={contactPreview.description}
                className="mb-8"
              />
            </motion.div>

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: siteConfig.contact.email,
                },
                {
                  icon: Phone,
                  label: 'Hotline',
                  value: siteConfig.contact.phone,
                },
                {
                  icon: MapPin,
                  label: 'Địa chỉ',
                  value: siteConfig.contact.address,
                },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="border-border-soft bg-background flex items-start gap-4 rounded-[20px] border p-4"
                >
                  <span className="icon-badge shrink-0">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-caption text-xs font-semibold tracking-wide uppercase">
                      {item.label}
                    </p>
                    <p className="text-heading font-semibold">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default memo(ContactPreview);
