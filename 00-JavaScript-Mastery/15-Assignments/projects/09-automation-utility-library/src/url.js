/** Purpose: URL helpers for test config. */
export function buildUrl(base, path = '/') {
  return `${String(base).replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`;
}
