/**
 * Combines class names cleanly, filtering out falsy values.
 * @param  {...(string|undefined|null|false)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Checks whether a URL is a valid, non-empty, non-placeholder link.
 * @param {string|undefined|null} url
 * @returns {boolean}
 */
export function isValidUrl(url) {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  return trimmed.length > 0 && trimmed !== "#" && !trimmed.startsWith("[");
}
