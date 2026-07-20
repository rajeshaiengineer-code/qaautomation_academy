/** Purpose: String helpers for automation. */
export function normalizeText(s) {
  return String(s ?? '').replace(/\s+/g, ' ').trim();
}
export function currencyToNumber(raw) {
  const n = Number(String(raw).replace(/[^0-9.-]/g, ''));
  if (!Number.isFinite(n)) throw new Error(`Invalid currency: ${raw}`);
  return n;
}
