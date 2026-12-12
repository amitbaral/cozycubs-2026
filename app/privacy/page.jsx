import PrivacyContent from './PrivacyContent';
import { SITE_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Cozy Cubs Australia Privacy Policy: Learn how we protect your personal data, SSL Square payment encryption, and private custom photo uploads.',
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: 'Privacy Policy | Cozy Cubs Australia',
    description: 'Privacy and data protection policies for Cozy Cubs custom bedding studio.',
    url: `${SITE_URL}/privacy`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function PrivacyPage() {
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
        name: 'Privacy Policy',
        item: `${SITE_URL}/privacy`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PrivacyContent />
    </>
  );
}
