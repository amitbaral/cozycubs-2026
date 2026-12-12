import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { isRateLimited } from '../src/lib/rateLimit.js';

const realFetch = globalThis.fetch;
const STORE_ENV = ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_URL', 'KV_REST_API_TOKEN'];

afterEach(() => {
  globalThis.fetch = realFetch;
  for (const name of STORE_ENV) delete process.env[name];
});

test('without a store, allows up to the limit per key and then blocks', async () => {
  for (let i = 0; i < 3; i++) assert.equal(await isRateLimited('memory:a', 3), false);
  assert.equal(await isRateLimited('memory:a', 3), true);
  assert.equal(await isRateLimited('memory:b', 3), false);
});

test('with a store configured, the shared counter decides', async () => {
  process.env.UPSTASH_REDIS_REST_URL = 'https://store.example/';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'token-123';
  const calls = [];
  let count = 0;
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    count += 1;
    return new Response(JSON.stringify([{ result: count }, { result: 1 }]));
  };

  assert.equal(await isRateLimited('shared:a', 1, 60000), false);
  assert.equal(await isRateLimited('shared:a', 1, 60000), true);

  assert.equal(calls[0].url, 'https://store.example/pipeline');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer token-123');
  assert.deepEqual(JSON.parse(calls[0].init.body), [['INCR', 'ratelimit:shared:a'], ['PEXPIRE', 'ratelimit:shared:a', 60000, 'NX']]);
});

test('falls back to the in-memory count when the store is down', async (t) => {
  t.mock.method(console, 'error', () => {});
  process.env.KV_REST_API_URL = 'https://store.example';
  process.env.KV_REST_API_TOKEN = 'token-123';
  globalThis.fetch = async () => { throw new Error('connect ECONNREFUSED'); };

  assert.equal(await isRateLimited('outage:a', 1), false);
  assert.equal(await isRateLimited('outage:a', 1), true);
});
