import SizeGuideContent from './SizeGuideContent';
import { SITE_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Australian Bed & Doona Cover Size Guide',
  description: 'Official Australian Bed Size guide for Single, Double, Queen, King, and Super King doona covers by Cozy Cubs. View dimensions, fabric comparisons, and thread counts.',
  alternates: {
    canonical: `${SITE_URL}/size-guide`,
  },
  openGraph: {
    title: 'Australian Bed Size Guide | Cozy Cubs Australia',
    description: 'Complete dimensions and fabric guide for Australian doona covers and quilt sets.',
    url: `${SITE_URL}/size-guide`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function SizeGuidePage() {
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
        name: 'Size Guide',
        item: `${SITE_URL}/size-guide`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SizeGuideContent />
    </>
  );
}
