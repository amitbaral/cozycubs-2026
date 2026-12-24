// Base64 adds about a third, so this keeps emails under the 20-25 MB limits most inboxes enforce.
export const MAX_ATTACHMENT_BYTES = 14 * 1024 * 1024;
const DOWNLOAD_TIMEOUT_MS = 8000;

const EXTENSIONS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };

/** The variation's own image, falling back to its parent item's first image. Takes Square SDK catalog objects. */
export function productImageUrl(variation, relatedObjects = []) {
  const byId = new Map(relatedObjects.map((o) => [o.id, o]));
  const data = variation?.itemVariationData;
  const parent = byId.get(data?.itemId);
  return [...(data?.imageIds || []), ...(parent?.itemData?.imageIds || [])]
    .map((id) => byId.get(id)?.imageData?.url)
    .find(Boolean) || '';
}

// The customer's own upload wins; the product photo is only used when there isn't one.
const imageUrlFor = (item) => item.artworkUrl || item.productImageUrl || '';

async function download(url, fetchImpl) {
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS), cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const contentType = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!EXTENSIONS[contentType]) throw new Error(`Unsupported type ${contentType}`);
    if (Number(res.headers.get('content-length')) > MAX_ATTACHMENT_BYTES) throw new Error('Too large to attach');
    const content = Buffer.from(await res.arrayBuffer());
    return { content, contentType };
  } catch (err) {
    console.error('Order image not attached:', url, err.message);
    return null;
  }
}

/** Downloads each distinct order image once. Never throws: failed images are simply left out. */
export async function loadOrderImages(items, fetchImpl = fetch) {
  const urls = [...new Set(items.map(imageUrlFor).filter(Boolean))];
  const files = await Promise.all(urls.map((url) => download(url, fetchImpl)));
  return new Map(urls.map((url, i) => [url, files[i]]).filter(([, file]) => file));
}

/** Email attachments for these items. Customer uploads get first claim on the size budget. */
export function orderAttachments(items, images) {
  const seen = new Set();
  const attachments = [];
  let total = 0;
  const uploadsFirst = [...items].sort((a, b) => Number(Boolean(b.artworkUrl)) - Number(Boolean(a.artworkUrl)));
  for (const item of uploadsFirst) {
    const url = imageUrlFor(item);
    const file = images.get(url);
    if (!file || seen.has(url)) continue;
    seen.add(url);
    if (total + file.content.length > MAX_ATTACHMENT_BYTES) {
      console.error('Order image not attached: email size limit reached', url);
      continue;
    }
    total += file.content.length;
    const name = item.patternName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'item';
    attachments.push({
      filename: `${attachments.length + 1}-${name}-${item.artworkUrl ? 'customer-upload' : 'product'}.${EXTENSIONS[file.contentType]}`,
      content: file.content,
      contentType: file.contentType
    });
  }
  return attachments;
}
