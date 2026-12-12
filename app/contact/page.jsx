import ContactClient from './ContactClient';
import { SITE_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Cozy Cubs Australia customer support. We help with custom quilt cover orders, photo uploads, custom bed sizes, and delivery tracking.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Support | Cozy Cubs Australia',
    description: 'Get in touch with Cozy Cubs customer support for custom bedding inquiries.',
    url: `${SITE_URL}/contact`,
    siteName: 'Cozy Cubs Australia',
  },
};

export default function ContactPage() {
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
        name: 'Contact Support',
        item: `${SITE_URL}/contact`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactClient />
    </>
  );
}
