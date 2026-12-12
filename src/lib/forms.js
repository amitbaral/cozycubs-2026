import { NextResponse } from 'next/server';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function clean(value, maxLength = 120) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export function jsonError(error, status = 400) {
  return NextResponse.json({ success: false, error }, { status });
}

export function clientIp(request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
}

export { isRateLimited } from './rateLimit';

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
