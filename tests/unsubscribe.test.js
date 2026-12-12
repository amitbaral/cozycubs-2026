import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { isValidUnsubscribeToken, unsubscribeLinks, unsubscribeToken } from '../src/lib/unsubscribe.js';

afterEach(() => {
  delete process.env.NEWSLETTER_SECRET;
  delete process.env.CRON_SECRET;
});

test('a token only unsubscribes the address it was issued for', () => {
  process.env.NEWSLETTER_SECRET = 'test-secret';
  const token = unsubscribeToken('Parent@Example.com');

  assert.equal(isValidUnsubscribeToken('parent@example.com', token), true);
  assert.equal(isValidUnsubscribeToken('someone-else@example.com', token), false);
  assert.equal(isValidUnsubscribeToken('parent@example.com', `${token.slice(0, -1)}${token.endsWith('A') ? 'B' : 'A'}`), false);
  assert.equal(isValidUnsubscribeToken('parent@example.com', undefined), false);
});

test('tokens from a different secret are rejected', () => {
  process.env.NEWSLETTER_SECRET = 'old-secret';
  const token = unsubscribeToken('parent@example.com');
  process.env.NEWSLETTER_SECRET = 'new-secret';
  assert.equal(isValidUnsubscribeToken('parent@example.com', token), false);
});

test('no secret means no links and nothing validates', () => {
  assert.equal(unsubscribeLinks('parent@example.com'), null);
  assert.equal(isValidUnsubscribeToken('parent@example.com', 'anything'), false);
});

test('links carry the address and a token that validates', () => {
  process.env.CRON_SECRET = 'fallback-secret';
  const { page, oneClick } = unsubscribeLinks('parent+kids@example.com');
  for (const link of [page, oneClick]) {
    const { searchParams } = new URL(link);
    assert.equal(searchParams.get('e'), 'parent+kids@example.com');
    assert.equal(isValidUnsubscribeToken(searchParams.get('e'), searchParams.get('t')), true);
  }
  assert.match(page, /\/unsubscribe\?/);
  assert.match(oneClick, /\/api\/newsletter\/unsubscribe\?/);
});
