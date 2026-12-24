import test from 'node:test';
import assert from 'node:assert/strict';
import { loadOrderImages, MAX_ATTACHMENT_BYTES, orderAttachments, productImageUrl } from '../src/lib/orderImages.js';

const image = (body = 'x', type = 'image/jpeg', headers = {}) => new Response(body, { headers: { 'content-type': type, ...headers } });
const upload = { patternName: 'Custom Photo Upload', artworkUrl: 'https://blob/a.png', productImageUrl: 'https://sq/generic.jpg' };
const readyMade = { patternName: 'Dreamy Kitten Love', artworkUrl: '', productImageUrl: 'https://sq/kitten.jpg' };

test('attaches the customer upload when there is one, otherwise the product image', async () => {
  const requested = [];
  const items = [readyMade, upload, readyMade];
  const images = await loadOrderImages(items, async (url) => {
    requested.push(url);
    return url.endsWith('.png') ? image('art', 'image/png') : image('kitten');
  });
  assert.deepEqual(requested, ['https://sq/kitten.jpg', 'https://blob/a.png']);
  const attachments = orderAttachments(items, images);
  assert.deepEqual(attachments.map((a) => a.filename), ['1-custom-photo-upload-customer-upload.png', '2-dreamy-kitten-love-product.jpg']);
  assert.equal(attachments[0].content.toString(), 'art');
});

test('leaves out images that fail, are not images or are too large, without throwing', async (t) => {
  t.mock.method(console, 'error', () => {});
  const responses = [
    async () => { throw new Error('network'); },
    async () => new Response('no', { status: 404 }),
    async () => image('<html>', 'text/html'),
    async () => image('x', 'image/jpeg', { 'content-length': String(MAX_ATTACHMENT_BYTES + 1) })
  ];
  for (const respond of responses) {
    const images = await loadOrderImages([upload], respond);
    assert.deepEqual(orderAttachments([upload], images), []);
  }
});

test('keeps the email under the size limit, giving customer uploads priority', (t) => {
  t.mock.method(console, 'error', () => {});
  const big = { content: Buffer.alloc(MAX_ATTACHMENT_BYTES - 1), contentType: 'image/png' };
  const images = new Map([[readyMade.productImageUrl, big], [upload.artworkUrl, big]]);
  const attachments = orderAttachments([readyMade, upload], images);
  assert.deepEqual(attachments.map((a) => a.filename), ['1-custom-photo-upload-customer-upload.png']);
});

test('uses the variation image first, then the parent item image', () => {
  const related = [
    { id: 'ITEM1', itemData: { imageIds: ['IMG1'] } },
    { id: 'IMG1', imageData: { url: 'https://sq/item.jpg' } },
    { id: 'IMG2', imageData: { url: 'https://sq/variation.jpg' } }
  ];
  assert.equal(productImageUrl({ itemVariationData: { itemId: 'ITEM1', imageIds: ['IMG2'] } }, related), 'https://sq/variation.jpg');
  assert.equal(productImageUrl({ itemVariationData: { itemId: 'ITEM1' } }, related), 'https://sq/item.jpg');
  assert.equal(productImageUrl({ itemVariationData: {} }), '');
});
