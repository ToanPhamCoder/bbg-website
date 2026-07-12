import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui';
import { footerNavigation, siteConfig } from '@/config';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-surface mt-auto border-t">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-3">
          <p className="font-display text-title text-brand-800">
            {siteConfig.shortName}
          </p>
          <p className="text-body text-ink-muted max-w-sm">
            {siteConfig.tagline}
          </p>
          <p className="text-caption text-ink-subtle">
            Architecture scaffold — footer content TBD.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {footerNavigation.map((group) => (
            <div key={group.title}>
              <p className="text-ink mb-3 text-sm font-semibold">
                {group.title}
              </p>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-ink-muted hover:text-ink text-sm transition-colors"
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

      <div className="border-border border-t">
        <Container className="text-caption text-ink-subtle flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.contact.email}</p>
        </Container>
      </div>
    </footer>
  );
}

export default memo(Footer);
