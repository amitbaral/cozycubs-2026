import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotals, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../src/lib/pricing.js';

const items = (...prices) => prices.map((price) => ({ price }));

test('charges flat shipping below the free-shipping threshold and nothing at or above it', () => {
  assert.deepEqual(
    calculateTotals(items(FREE_SHIPPING_THRESHOLD - 0.01)),
    { subtotal: 119.99, discountAmount: 0, discountLabel: '', discountCode: '', shippingCost: SHIPPING_FEE, total: 134.99 }
  );
  assert.equal(calculateTotals(items(FREE_SHIPPING_THRESHOLD)).shippingCost, 0);
});

test('an empty cart costs nothing, including shipping', () => {
  const totals = calculateTotals([]);
  assert.equal(totals.total, 0);
  assert.equal(totals.shippingCost, 0);
});

test('free shipping is decided on the subtotal before the discount', () => {
  const totals = calculateTotals(items(130), { code: 'SAVE20', type: 'percent', percent: 20 });
  assert.equal(totals.discountAmount, 26);
  assert.equal(totals.shippingCost, 0);
  assert.equal(totals.total, 104);
});

test('a percentage discount stops at its maximum amount', () => {
  const totals = calculateTotals(items(400), { code: 'BIG', type: 'percent', percent: 50, maxAmount: 30 });
  assert.equal(totals.discountAmount, 30);
  assert.equal(totals.total, 370);
  assert.equal(totals.discountLabel, '50% off');
});

test('a fixed discount can never exceed the subtotal', () => {
  const totals = calculateTotals(items(40), { code: 'GIFT100', type: 'fixed', amount: 100 });
  assert.equal(totals.discountAmount, 40);
  assert.equal(totals.total, SHIPPING_FEE);
});

test('totals are exact to the cent', () => {
  const totals = calculateTotals(items(33.33, 33.33, 33.33), { code: 'TEN', type: 'percent', percent: 10 });
  assert.equal(totals.subtotal, 99.99);
  assert.equal(totals.discountAmount, 10);
  assert.equal(totals.total, 104.99);
});
