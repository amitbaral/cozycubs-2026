import DoonaKingdomContent from './DoonaKingdomContent';
import { SITE_URL } from '../../../src/lib/site';

export const metadata = {
  title: 'Cozy Cubs vs Doona Kingdom \u2013 Custom Quilt Cover Comparison',
  description: 'Cozy Cubs vs Doona Kingdom: personalisation options, print preview, Australian sizes, fabrics and delivery times compared.',
  alternates: {
    canonical: `${SITE_URL}/compare/doona-kingdom`,
  },
  openGraph: {
    title: 'Cozy Cubs vs Doona Kingdom | Custom Bedding Comparison',
    description: 'How Cozy Cubs personalised doona covers compare with Doona Kingdom.',
    url: `${SITE_URL}/compare/doona-kingdom`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function DoonaKingdomComparePage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Cozy Cubs vs Doona Kingdom Comparison',
    description: 'Direct comparison of Cozy Cubs personalised doona covers vs Doona Kingdom.',
    numberOfItems: 2,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Cozy Cubs Australia (Personalised Doona Covers)',
        url: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Doona Kingdom Australia',
        url: 'https://doonakingdom.com.au',
      },
    ],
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
        name: 'Compare',
        item: `${SITE_URL}/compare`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Cozy Cubs vs Doona Kingdom',
        item: `${SITE_URL}/compare/doona-kingdom`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <DoonaKingdomContent />
    </>
  );
}
