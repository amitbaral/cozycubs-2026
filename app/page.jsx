import App from '../src/App';
import { getBestSellers, getFirstProductPage } from '../src/lib/catalog';
import { SITE_URL } from '../src/lib/site';

export const revalidate = 1800;

export const metadata = {
  title: { absolute: 'Personalised Doona & Quilt Covers | Custom Bedding | Cozy Cubs' },
  description: 'Turn photos, names and drawings into custom doona cover sets. Preview your design in Australian sizes from Cot to Super King. Choose cotton or polyester.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Personalised Doona & Quilt Covers | Custom Bedding | Cozy Cubs',
    description: 'Turn photos, names and drawings into custom doona cover sets. Preview your design in Australian sizes from Cot to Super King. Choose cotton or polyester.',
    url: SITE_URL,
    siteName: 'Cozy Cubs Australia',
    locale: 'en_AU',
    type: 'website',
    // A page-level openGraph replaces the layout's entirely, so the image must be repeated here.
    images: [{ url: '/og-image.jpg', width: 1376, height: 768, alt: 'Custom photo doona cover set by Cozy Cubs Australia' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Personalised Doona & Quilt Covers | Cozy Cubs Australia',
    images: ['/og-image.jpg'],
  },
};

export default async function HomePage() {
  let initialPage = null;
  let bestSellers = [];
  try {
    const [page, topSellers] = await Promise.all([
      getFirstProductPage(),
      getBestSellers(8).catch(() => [])
    ]);
    initialPage = {
      nextCursor: page.nextCursor,
      // Trim to the fields the home page reads; the full objects bloat the HTML payload.
      products: page.products.map(({ sku, createdAt, updatedAt, imageUrls, variations, ...p }) => ({
        ...p,
        description: p.description.slice(0, 160),
        variations: (variations || []).map(({ id, name, priceAUD }) => ({ id, name, priceAUD }))
      }))
    };
    bestSellers = topSellers.map(({ id, name, previewUrl, minPriceAUD, isBedding }) => ({
      id,
      name,
      previewUrl,
      minPriceAUD,
      isBedding
    }));
  } catch (err) {
    console.error('Home: Square fetch failed', err.squareErrors ? JSON.stringify(err.squareErrors) : err);
  }
  return <App initialPage={initialPage} bestSellers={bestSellers} />;
}
