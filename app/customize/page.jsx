import CustomizeClient from './CustomizeClient';
import { SITE_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Design Your Own Doona Cover \u2013 Online Designer',
  description: 'Design your own doona cover online. Upload a photo or kids\u2019 drawing, add a name, preview the print at real proportions and order in any Australian bed size.',
  alternates: {
    canonical: `${SITE_URL}/customize`,
  },
  openGraph: {
    title: 'Design Your Own Doona Cover | Cozy Cubs Australia',
    description: 'Upload a photo, add a name and preview your custom doona cover before you order.',
    url: `${SITE_URL}/customize`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function CustomizePage() {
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
        name: 'Designer',
        item: `${SITE_URL}/customize`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CustomizeClient />
    </>
  );
}
