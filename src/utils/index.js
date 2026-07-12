/**
 * Class name utility — merges truthy class strings.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Safe JSON parse with fallback.
 */
export function safeJsonParse(value, fallback = null) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

/**
 * Format a page title using the site template.
 */
export function formatPageTitle(title, template = '%s | BBG Marketing Agency') {
  if (!title) return template.replace('%s | ', '').replace('%s', '').trim();
  return template.replace('%s', title);
}

/**
 * Delay helper for loaders / demos.
 */
export function sleep(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Scroll to top of the window.
 */
export function scrollToTop(behavior = 'smooth') {
  window.scrollTo({ top: 0, left: 0, behavior });
}
