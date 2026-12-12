import DataDeletionClient from './DataDeletionClient';
import { SITE_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Data Deletion Instructions',
  robots: { index: false, follow: true },
  description: 'Instructions for requesting user data deletion and removing Meta / Facebook app integrations for Cozy Cubs Australia.',
  alternates: {
    canonical: `${SITE_URL}/data-deletion`,
  },
  openGraph: {
    title: 'User Data Deletion Instructions | Cozy Cubs Australia',
    description: 'Instructions for removing Meta integrations and deleting user data.',
    url: `${SITE_URL}/data-deletion`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function DataDeletionPage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'User Data Deletion Instructions',
    url: `${SITE_URL}/data-deletion`,
    description: 'User data deletion instructions for Meta compliance.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <DataDeletionClient />
    </>
  );
}
