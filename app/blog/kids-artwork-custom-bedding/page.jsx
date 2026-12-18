import ArtworkContent from './ArtworkContent';
import { SITE_URL } from '../../../src/lib/site';

export const metadata = {
  title: 'Turn Kids\u2019 Artwork & Drawings into Custom Bedding',
  description: 'Turn your child\u2019s drawings, paintings or family photos into a custom printed doona cover set with Cozy Cubs Australia.',
  alternates: {
    canonical: `${SITE_URL}/blog/kids-artwork-custom-bedding`,
  },
  openGraph: {
    title: 'Transforming Kids Artwork into Custom Bedding | Cozy Cubs Australia',
    description: 'Learn how to turn your child’s drawings into heirloom quality custom quilt covers.',
    url: `${SITE_URL}/blog/kids-artwork-custom-bedding`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function ArtworkArticlePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Transforming Kids Artwork & Drawings into Custom Bedding',
    description: 'How to capture, upload, and print your child\u2019s drawings onto a keepsake quilt cover.',
    url: `${SITE_URL}/blog/kids-artwork-custom-bedding`,
    mainEntityOfPage: `${SITE_URL}/blog/kids-artwork-custom-bedding`,
    image: `${SITE_URL}/images/hero-doona.webp`,
    datePublished: '2026-08-20',
    dateModified: '2026-08-20',
    author: {
      '@type': 'Organization',
      name: 'Cozy Cubs Design Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Cozy Cubs Australia',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  };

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
        name: 'Journal',
        item: `${SITE_URL}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Kids Artwork Custom Bedding Guide',
        item: `${SITE_URL}/blog/kids-artwork-custom-bedding`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ArtworkContent />
    </>
  );
}
