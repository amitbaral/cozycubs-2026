import { getProductSummaries } from '../src/lib/catalog';
import { productPath } from '../src/lib/productUrl';
import { CATEGORIES, productsInCategory } from '../src/data/categories';
import { SUBURBS } from '../src/data/suburbs';
import { getBlogIndex } from '../src/lib/blogStore';
import { SITE_URL } from '../src/lib/site';

export const revalidate = 3600;

const STATIC_ROUTES = [
  '/', '/collections', '/customize', '/custom-doona-cover', '/size-guide', '/faq', '/shipping', '/returns', '/about', '/contact',
  '/blog', '/blog/australian-bedding-size-guide', '/blog/organic-cotton-doona-care-guide',
  '/blog/kids-artwork-custom-bedding', '/blog/personalised-christmas-gift-ideas',
  '/compare', '/compare/doona-kingdom', '/locations', '/privacy', '/terms'
];
// Pages that list catalog products, so their content changes when the catalog does.
const LISTING_ROUTES = new Set(['/', '/collections', '/customize']);

// Google ignores changefreq/priority and only trusts lastmod when it is accurate, so lastmod is
// set only where a real date exists: products (Square updatedAt), collections and listing pages
// (newest product in them), and blog posts. Static pages are left without one rather than faked.
const latest = (items) => {
  const times = items.map((p) => Date.parse(p.updatedAt)).filter(Number.isFinite);
  return times.length ? new Date(Math.max(...times)) : undefined;
};

export default async function sitemap() {
  let products = [];
  try {
    products = await getProductSummaries();
  } catch (err) {
    console.error('Sitemap: could not load Square products', err.squareErrors ? JSON.stringify(err.squareErrors) : err);
  }
  const catalogUpdated = latest(products);

  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LISTING_ROUTES.has(path) ? catalogUpdated : undefined
  }));

  const productEntries = products.map((p) => ({
    url: `${SITE_URL}${productPath(p)}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
    images: p.previewUrl ? [p.previewUrl] : undefined
  }));

  const categoryEntries = CATEGORIES.map((c) => ({
    url: `${SITE_URL}/collections/${c.slug}`,
    lastModified: latest(productsInCategory(products, c))
  }));

  const blogEntries = (await getBlogIndex()).map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    images: p.image ? [p.image] : undefined
  }));

  const suburbEntries = SUBURBS.map((s) => ({
    url: `${SITE_URL}/locations/${s.slug}`
  }));

  return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries, ...suburbEntries];
}
