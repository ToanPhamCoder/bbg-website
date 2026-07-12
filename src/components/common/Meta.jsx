import { useEffect } from 'react';
import { siteConfig } from '@/config';

/**
 * Lightweight SEO / Open Graph meta updater for SPA pages.
 */
function Meta({
  title,
  description,
  path = '',
  image = '/favicon.svg',
  type = 'website',
}) {
  useEffect(() => {
    const fullTitle = title
      ? siteConfig.seo.titleTemplate.replace('%s', title)
      : siteConfig.seo.defaultTitle;
    const desc = description || siteConfig.seo.defaultDescription;
    const url = `${siteConfig.url}${path}`;

    document.title = fullTitle;

    const setMeta = (attr, key, content) => {
      if (!content) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
  }, [title, description, path, image, type]);

  return null;
}

export default Meta;
