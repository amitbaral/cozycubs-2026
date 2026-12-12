import { createHmac, timingSafeEqual } from 'node:crypto';
import { SITE_URL } from './site.js';

// A dedicated NEWSLETTER_SECRET is preferred; CRON_SECRET is the fallback so links work without extra setup.
const signingKey = () => process.env.NEWSLETTER_SECRET || process.env.CRON_SECRET;

/** Signed per-address token, so an unsubscribe link only works for the address it was emailed to. */
export function unsubscribeToken(email) {
  const key = signingKey();
  if (!key || !email) return null;
  return createHmac('sha256', key).update(`newsletter-unsubscribe:${email.trim().toLowerCase()}`).digest('base64url');
}

export function isValidUnsubscribeToken(email, token) {
  const expected = unsubscribeToken(email);
  if (!expected || typeof token !== 'string') return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** `page` is the link people click; `oneClick` is the POST target mail apps use for their own Unsubscribe button. */
export function unsubscribeLinks(email) {
  const token = unsubscribeToken(email);
  if (!token) return null;
  const query = new URLSearchParams({ e: email.trim().toLowerCase(), t: token });
  return { page: `${SITE_URL}/unsubscribe?${query}`, oneClick: `${SITE_URL}/api/newsletter/unsubscribe?${query}` };
}
