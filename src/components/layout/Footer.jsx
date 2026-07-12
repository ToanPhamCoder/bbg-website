import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Music2 } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { Container, Button } from '@/components/ui';
import { footerNavigation, siteConfig } from '@/config';
import logo from '@/assets/images/logo.jpg';

const socialLinks = [
  { icon: FaFacebookF, href: siteConfig.social.facebook, label: 'Facebook' },
  { icon: FaLinkedinIn, href: siteConfig.social.linkedin, label: 'LinkedIn' },
  { icon: Music2, href: siteConfig.social.tiktok, label: 'TikTok' },
  { icon: FaInstagram, href: siteConfig.social.instagram, label: 'Instagram' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-footer mt-auto text-white">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.3fr_1.7fr]">
        <div>
          <Link to="/" className="mb-5 inline-flex items-center gap-3">
            <img
              src={logo}
              alt={siteConfig.legalName}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <p className="text-lg font-extrabold text-white">
                {siteConfig.shortName}
              </p>
              <p className="text-footer-muted text-xs">
                {siteConfig.legalName}
              </p>
            </div>
          </Link>
          <p className="text-footer-muted mb-6 max-w-sm text-sm leading-relaxed">
            {siteConfig.tagline}
          </p>
          <div className="flex gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="hover:text-orange flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300"
              >
                <item.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerNavigation.map((group) => (
            <div key={group.title}>
              <p className="mb-4 text-sm font-bold text-white">{group.title}</p>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.path + link.label}>
                    <Link
                      to={link.path}
                      className="text-footer-muted hover:text-orange text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="border-t border-white/10 py-10">
        <div className="flex flex-col gap-4 rounded-[20px] bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 font-bold text-white">Đăng ký nhận bản tin</p>
            <p className="text-footer-muted text-sm">
              Nhận insight tăng trưởng và case study mới từ BBG.
            </p>
          </div>
          <form
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Email của bạn"
              className="input-field min-h-12 flex-1 border-transparent bg-white"
              aria-label="Email nhận bản tin"
            />
            <Button type="submit" variant="orange">
              Đăng ký
            </Button>
          </form>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="text-footer-muted flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>{siteConfig.contact.email}</p>
        </Container>
      </div>
    </footer>
  );
}

export default memo(Footer);
