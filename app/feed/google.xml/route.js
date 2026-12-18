import { unstable_cache } from 'next/cache';
import { fetchProductPage } from '../../../src/lib/catalog';
import { productPath } from '../../../src/lib/productUrl';
import { SITE_URL } from '../../../src/lib/site';
import { isBeddingProduct } from '../../../src/lib/variations';
// Same values as the product page JSON-LD, so Merchant Center sees no shipping mismatch.
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../../../src/lib/pricing';

// Google Merchant Center product feed (RSS 2.0 + g: namespace), fetched daily by Merchant Center.
export const dynamic = 'force-dynamic';

const BRAND = 'Cozy Cubs Australia';

function esc(value = '') {
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Square descriptions use emoji headings and repeat the product name on the first line.
function cleanDescription(product) {
  const lines = (product.description || '')
    .split(/\r?\n/)
    .map((l) => l.replace(/\p{Extended_Pictographic}|\u{FE0F}/gu, '').trim())
    .filter(Boolean);
  if (lines[0]?.toLowerCase() === product.name.toLowerCase()) lines.shift();
  const text = lines.join(' ').replace(/\s{2,}/g, ' ').trim();
  return (text || `${product.name} from ${BRAND}, delivered Australia-wide.`).slice(0, 1500);
}

// Australians search "quilt cover" as often as "doona cover", so bedding titles carry both terms.
function feedTitle(name, bedding) {
  if (!bedding) return name;
  if (/quilt/i.test(name)) return name;
  if (/doona|duvet/i.test(name)) return `${name} | Quilt Cover Set`;
  return `${name} | Custom Doona & Quilt Cover Set`;
}

function itemXml({ id, title, description, link, images, price, bedding }) {
  const [image, ...extra] = images;
  return `<item>
<g:id>${esc(id)}</g:id>
<g:title>${esc(title.slice(0, 150))}</g:title>
<g:description>${esc(description)}</g:description>
<g:link>${esc(link)}</g:link>
<g:image_link>${esc(image)}</g:image_link>${extra.slice(0, 10).map((src) => `\n<g:additional_image_link>${esc(src)}</g:additional_image_link>`).join('')}
<g:availability>in_stock</g:availability>
<g:condition>new</g:condition>
<g:price>${price.toFixed(2)} AUD</g:price>
<g:shipping><g:country>AU</g:country><g:price>${(price >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE).toFixed(2)} AUD</g:price><g:min_handling_time>14</g:min_handling_time><g:max_handling_time>21</g:max_handling_time><g:min_transit_time>2</g:min_transit_time><g:max_transit_time>7</g:max_transit_time></g:shipping>
<g:brand>${esc(BRAND)}</g:brand>
<g:identifier_exists>no</g:identifier_exists>${bedding ? `
<g:google_product_category>Home &amp; Garden &gt; Linens &amp; Bedding &gt; Bedding &gt; Duvet Covers</g:google_product_category>
<g:product_type>Bedding &gt; Custom Doona &amp; Quilt Cover Sets</g:product_type>` : ''}
</item>`;
}

const allProducts = unstable_cache(async () => {
  const all = [];
  let cursor;
  do {
    const page = await fetchProductPage(cursor);
    // Keep only what the feed uses so the cache entry stays small.
    for (const p of page.products) {
      const prices = p.variations.map((v) => v.priceAUD).filter((n) => n > 0);
      if (!p.imageUrls.length || !prices.length) continue; // Google rejects items without an image or price
      all.push({
        id: p.id,
        name: p.name,
        description: cleanDescription(p),
        imageUrls: p.imageUrls.slice(0, 6),
        price: Math.min(...prices),
        bedding: isBeddingProduct(p)
      });
    }
    cursor = page.nextCursor;
  } while (cursor);
  return all;
}, ['google-feed-products-v4'], { revalidate: 3600, tags: ['square-catalog'] });

export async function GET() {
  let products;
  try {
    products = await allProducts();
  } catch (err) {
    console.error('Google feed: Square fetch failed', err.squareErrors ? JSON.stringify(err.squareErrors) : err);
    return new Response('Feed temporarily unavailable', { status: 503 });
  }

  // One item per product at its lowest variant price; the product page's JSON-LD lists every size/fabric offer.
  const items = products.map((p) =>
    itemXml({ id: p.id, title: feedTitle(p.name, p.bedding), description: p.description, link: `${SITE_URL}${productPath(p)}`, images: p.imageUrls, price: p.price, bedding: p.bedding })
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${esc(BRAND)}</title>
<link>${SITE_URL}</link>
<description>${esc(BRAND)} product feed</description>
${items.join('\n')}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
