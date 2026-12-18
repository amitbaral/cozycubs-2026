import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PINNED_BEST_SELLER_IDS,
  getBestSellerBadge,
  scoreProductPopularity,
  selectBestSellers,
  sortProducts
} from '../src/lib/bestsellers.js';
import { CUSTOM_PHOTO_ITEM_ID } from '../src/lib/variations.js';

const bedding = (id, name, extra = {}) => ({
  id,
  name,
  isBedding: true,
  previewUrl: `https://example.com/${id}.webp`,
  minPriceAUD: 89,
  updatedAt: '2026-08-01T00:00:00Z',
  ...extra
});

test('pinned custom photo item leads Best Sellers ahead of unpinned items', () => {
  const products = [
    bedding('DINO1', 'Personalised Dinosaur Quilt Cover Set'),
    bedding(CUSTOM_PHOTO_ITEM_ID, 'Custom Designed Personalized Family Photo Doona Cover Set'),
    bedding('PLAIN1', 'Minimal Stripe Doona Cover')
  ];

  const picked = selectBestSellers(products, { limit: 3 });
  assert.equal(picked[0].id, PINNED_BEST_SELLER_IDS[0]);
  assert.equal(picked[1].id, 'DINO1');
  assert.equal(picked[2].id, 'PLAIN1');
});

test('real Square order volume boosts items automatically', () => {
  const products = [
    bedding('DINO1', 'Personalised Dinosaur Quilt Cover Set'),
    bedding('PLAIN1', 'Minimal Linen Doona Cover')
  ];

  const salesCounts = { PLAIN1: 12 };
  assert.ok(scoreProductPopularity(products[1], salesCounts) > scoreProductPopularity(products[0], salesCounts));

  const picked = selectBestSellers(products, { limit: 2, salesCounts });
  assert.equal(picked[0].id, 'PLAIN1');
});

test('diverse selection spreads winning themes instead of repeating the same theme', () => {
  const products = [
    bedding('D1', 'Personalised Dinosaur T-Rex Doona Cover'),
    bedding('D2', 'Personalised Dinosaur Jurassic Quilt Cover'),
    bedding('D3', 'Personalised Dinosaur World Doona Cover'),
    bedding('S1', 'Personalised Basketball Sports Doona Cover'),
    bedding('C1', 'Personalised Construction Truck Doona Cover')
  ];

  const picked = selectBestSellers(products, { limit: 3, diverse: true, maxPerTheme: 1 });
  const ids = picked.map((p) => p.id);
  assert.ok(ids.includes('S1'));
  assert.ok(ids.includes('C1'));
  assert.equal(ids.filter((id) => id.startsWith('D')).length, 1);
});

test('products without images are penalised behind photographed items', () => {
  const products = [
    bedding('NOIMG', 'Personalised Dinosaur Doona Cover', { previewUrl: null }),
    bedding('WITHIMG', 'Classic Floral Doona Cover')
  ];

  const picked = selectBestSellers(products, { limit: 2 });
  assert.equal(picked[0].id, 'WITHIMG');
});

test('sortProducts supports popular, price-asc, price-desc and newest', () => {
  const products = [
    bedding('A', 'Basic Quilt Cover', { minPriceAUD: 120, updatedAt: '2026-07-01T00:00:00Z' }),
    bedding('B', 'Personalised Construction Truck Doona Cover', { minPriceAUD: 79, updatedAt: '2026-09-01T00:00:00Z' }),
    bedding('C', 'Luxury Cotton Doona Cover', { minPriceAUD: 189, updatedAt: '2026-08-01T00:00:00Z' })
  ];

  assert.deepEqual(sortProducts(products, 'popular').map((p) => p.id), ['B', 'C', 'A']);
  assert.deepEqual(sortProducts(products, 'price-asc').map((p) => p.id), ['B', 'A', 'C']);
  assert.deepEqual(sortProducts(products, 'price-desc').map((p) => p.id), ['C', 'A', 'B']);
  assert.deepEqual(sortProducts(products, 'newest').map((p) => p.id), ['B', 'C', 'A']);
});

test('getBestSellerBadge assigns clear rank labels', () => {
  const photo = bedding(CUSTOM_PHOTO_ITEM_ID, 'Custom Family Photo Doona Cover');
  const art = bedding('ART1', 'Kids Artwork Drawing Doona Cover');
  const sport = bedding('SP1', 'Basketball Doona Cover');

  assert.equal(getBestSellerBadge(photo, 0), '#1 Best Seller');
  assert.equal(getBestSellerBadge(art, 1), 'Top Gift Pick');
  assert.equal(getBestSellerBadge(sport, 2), 'Most Popular');
  assert.equal(getBestSellerBadge(sport, 5), 'Best Seller');
});
