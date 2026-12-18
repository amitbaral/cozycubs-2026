import GuideContent from './GuideContent';
import { SITE_URL } from '../../../src/lib/site';

export const metadata = {
  title: 'Australian Bedding Size Guide: Cot to Super King',
  description: 'Australian doona cover sizes: Single (140x210cm), Double (180x210cm), Queen (210x210cm), King (240x220cm), Super King (260x230cm), plus Cot and King Single. Dimensions & sizing tips.',
  alternates: {
    canonical: `${SITE_URL}/blog/australian-bedding-size-guide`,
  },
  openGraph: {
    title: 'Ultimate Australian Bedding Size Guide | Cozy Cubs Australia',
    description: 'Learn exact Australian doona dimensions for Single, Double, Queen, King, and Super King bedding.',
    url: `${SITE_URL}/blog/australian-bedding-size-guide`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function SizeGuideArticlePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Ultimate Australian Bedding Size Guide: Single to Super King',
    description: 'Complete guide to standard Australian quilt cover dimensions and bedding sizing tips.',
    url: `${SITE_URL}/blog/australian-bedding-size-guide`,
    mainEntityOfPage: `${SITE_URL}/blog/australian-bedding-size-guide`,
    image: `${SITE_URL}/images/hero-doona.webp`,
    datePublished: '2026-08-28',
    dateModified: '2026-08-28',
    author: {
      '@type': 'Organization',
      name: 'Cozy Cubs Studio Team',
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
        name: 'AU Bedding Size Guide',
        item: `${SITE_URL}/blog/australian-bedding-size-guide`,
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
      <GuideContent />
    </>
  );
}
