import TermsContent from './TermsContent';
import { SITE_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Terms & Conditions',
  description: 'Cozy Cubs Australia terms and conditions: custom made-to-order bedding policies, copyright guidelines, and Australian Consumer Law guarantees.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: 'Terms & Conditions | Cozy Cubs Australia',
    description: 'Terms of Service for Cozy Cubs custom bedding studio.',
    url: `${SITE_URL}/terms`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function TermsPage() {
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
        name: 'Terms & Conditions',
        item: `${SITE_URL}/terms`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TermsContent />
    </>
  );
}
