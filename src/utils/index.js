export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function safeJsonParse(value, fallback = null) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function formatPageTitle(title, template = '%s | BBG Marketing Agency') {
  if (!title) return template.replace('%s | ', '').replace('%s', '').trim();
  return template.replace('%s', title);
}

export function sleep(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function scrollToTop(behavior = 'smooth') {
  window.scrollTo({ top: 0, left: 0, behavior });
}

export {
  fadeUp,
  fadeIn,
  scaleIn,
  staggerContainer,
  viewportOnce,
} from './motion';
