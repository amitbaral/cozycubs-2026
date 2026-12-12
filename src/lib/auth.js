import { timingSafeEqual } from 'node:crypto';
import { jsonError } from './forms';

export function hasBearerSecret(request, secret) {
  if (!secret) return false;
  const given = Buffer.from(request.headers.get('authorization') || '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Social Studio is a staff tool: returns an error response unless the request carries SOCIAL_STUDIO_SECRET. */
export function studioAuthError(request) {
  const secret = process.env.SOCIAL_STUDIO_SECRET;
  if (!secret) {
    console.error('Social Studio is disabled: SOCIAL_STUDIO_SECRET is not set');
    return jsonError('Social Studio is not configured on this deployment.', 503);
  }
  return hasBearerSecret(request, secret) ? null : jsonError('Incorrect or missing studio access key.', 401);
}
