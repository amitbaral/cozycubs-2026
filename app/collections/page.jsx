import CollectionsClient from './CollectionsClient';
import { getFirstProductPage } from '../../src/lib/catalog';
import { productPath } from '../../src/lib/productUrl';
import { SITE_URL } from '../../src/lib/site';

export const revalidate = 1800;

export const metadata = {
  title: 'Shop Personalised Bedding, Gifts & Home Collections',
  description: 'Browse personalised doona covers, custom gifts and home essentials from Cozy Cubs Australia.',
  alternates: {
    canonical: `${SITE_URL}/collections`,
  },
  openGraph: {
    title: 'Shop All Collections | Cozy Cubs Australia',
    description: 'Browse personalised doona covers, custom gifts and home essentials from Cozy Cubs Australia.',
    url: `${SITE_URL}/collections`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default async function CollectionsPage({ searchParams }) {
  const department = (await searchParams)?.department;
  const initialDepartment = ['bedding', 'gifts', 'trending', 'home-living'].includes(department) ? department : 'all';
  let initialPage = null;
  try {
    const page = await getFirstProductPage();
    // Descriptions are only used for search/category matching, so a short excerpt keeps the HTML light.
    initialPage = {
      nextCursor: page.nextCursor,
      products: page.products.map((p) => ({ ...p, description: p.description.slice(0, 300), imageUrls: undefined }))
    };
  } catch (err) {
    console.error('Collections: Square fetch failed', err.squareErrors ? JSON.stringify(err.squareErrors) : err);
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Collections',
        item: `${SITE_URL}/collections`,
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Doona Cover Designs & Collections',
    description: 'Personalisable doona cover and quilt cover designs by Cozy Cubs, in standard Australian bed sizes.',
    url: `${SITE_URL}/collections`,
    mainEntity: initialPage && initialDepartment === 'all' ? {
      '@type': 'ItemList',
      itemListElement: initialPage.products.slice(0, 30).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}${productPath(p)}`,
        name: p.name
      }))
    } : undefined
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c') }}
      />
      <CollectionsClient key={initialDepartment} initialDepartment={initialDepartment} initialPage={initialPage} />
    </>
  );
}
