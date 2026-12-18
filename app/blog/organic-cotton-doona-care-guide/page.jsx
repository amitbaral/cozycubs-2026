import CareContent from './CareContent';
import { SITE_URL } from '../../../src/lib/site';

export const metadata = {
  title: 'How to Wash & Care for Cotton and Polyester Doona Covers',
  description: 'How to wash and care for printed doona covers in cotton or polyester: water temperature, detergents and drying tips to keep colours bright and fabric soft.',
  alternates: {
    canonical: `${SITE_URL}/blog/organic-cotton-doona-care-guide`,
  },
  openGraph: {
    title: 'How to Care for Cotton & Polyester Doona Covers | Cozy Cubs Australia',
    description: 'Washing and care guide for printed cotton and polyester doona covers.',
    url: `${SITE_URL}/blog/organic-cotton-doona-care-guide`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function CareArticlePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Wash & Care for Cotton and Polyester Doona Covers',
    description: 'Washing & care guide for printed cotton and polyester quilt cover sets.',
    url: `${SITE_URL}/blog/organic-cotton-doona-care-guide`,
    mainEntityOfPage: `${SITE_URL}/blog/organic-cotton-doona-care-guide`,
    image: `${SITE_URL}/images/hero-doona.webp`,
    datePublished: '2026-08-25',
    dateModified: '2026-08-25',
    author: {
      '@type': 'Organization',
      name: 'Fabric Care Specialists',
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
        name: 'Doona Cover Care Guide',
        item: `${SITE_URL}/blog/organic-cotton-doona-care-guide`,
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
      <CareContent />
    </>
  );
}
