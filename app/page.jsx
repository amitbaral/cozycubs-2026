import App from '../src/App';
import { getFirstProductPage } from '../src/lib/catalog';
import { SITE_URL } from '../src/lib/site';

export const revalidate = 1800;

export const metadata = {
  title: { absolute: 'Cozy Cubs Australia | Home & Living, Trending Finds, Gifts & Custom Bedding' },
  description: 'Shop Australian home & kitchen essentials, trending TikTok finds, personalised gifts, and custom made-to-order doona cover sets. Delivered Australia-wide.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Cozy Cubs Australia | Home & Living, Trending Finds, Gifts & Custom Bedding',
    description: 'Shop curated home & kitchen essentials, viral trending finds, personalised gifts, and custom Australian doona cover sets.',
    url: SITE_URL,
    siteName: 'Cozy Cubs Australia',
  },
};

export default async function HomePage() {
  let initialPage = null;
  try {
    const page = await getFirstProductPage();
    initialPage = {
      nextCursor: page.nextCursor,
      // Trim to the fields the home page reads; the full objects bloat the HTML payload.
      products: page.products.map(({ sku, createdAt, updatedAt, imageUrls, variations, ...p }) => ({
        ...p,
        description: p.description.slice(0, 160),
        variations: (variations || []).map(({ id, name, priceAUD }) => ({ id, name, priceAUD }))
      }))
    };
  } catch (err) {
    console.error('Home: Square fetch failed', err.squareErrors ? JSON.stringify(err.squareErrors) : err);
  }
  return <App initialPage={initialPage} />;
}
