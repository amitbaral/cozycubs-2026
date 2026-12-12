import { NextResponse } from 'next/server';
import { SquareError } from 'square';
import { clean, clientIp, isRateLimited, jsonError } from '../../../../src/lib/forms';
import { ensureCustomerGroup, findCustomerIdByEmail, getSquareClient, NEWSLETTER_GROUP } from '../../../../src/lib/square';
import { isValidUnsubscribeToken } from '../../../../src/lib/unsubscribe';

// POST only: mail scanners prefetch links, so a GET must never unsubscribe anyone.
// Called by the /unsubscribe page and by mail apps honouring the List-Unsubscribe-Post header.
export async function POST(request) {
  if (await isRateLimited(`unsubscribe:${clientIp(request)}`, 20)) {
    return jsonError('Too many attempts. Please try again later.', 429);
  }

  const { searchParams } = new URL(request.url);
  const email = clean(searchParams.get('e'), 254).toLowerCase();
  if (!isValidUnsubscribeToken(email, searchParams.get('t'))) {
    return jsonError('This unsubscribe link is not valid. Reply to any of our emails and we\u2019ll remove you.', 400);
  }

  const square = getSquareClient();
  if (!square) return jsonError('Unsubscribing is temporarily unavailable. Please try again shortly.', 503);

  try {
    const customerId = await findCustomerIdByEmail(square, email);
    if (customerId) {
      const groupId = await ensureCustomerGroup(square, NEWSLETTER_GROUP);
      await square.customers.groups.remove({ customerId, groupId }).catch((err) => {
        // Already removed (e.g. the link was clicked twice) still counts as unsubscribed.
        if (!(err instanceof SquareError && err.statusCode === 404)) throw err;
      });
    }
  } catch (err) {
    console.error('Newsletter unsubscribe failed:', err instanceof SquareError ? JSON.stringify(err.errors) : err);
    return jsonError('We couldn\u2019t unsubscribe you right now. Please try again shortly.', 502);
  }

  return NextResponse.json({ success: true });
}
