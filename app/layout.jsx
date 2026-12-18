import './globals.css';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
import { SITE_URL } from '../src/lib/site';
import MetaPixel from '../src/components/MetaPixel';
import WelcomeOfferPopup from '../src/components/WelcomeOfferPopup';

const headingFont = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Cozy Cubs Australia | Home & Living, Trending Finds, Gifts & Custom Bedding',
    template: '%s | Cozy Cubs Australia',
  },
  description: 'Shop Australian home & kitchen essentials, trending TikTok finds, personalised gifts, and custom made-to-order doona cover sets. Delivered Australia-wide.',
  keywords: [
    'Cozy Cubs Australia',
    'home and living Australia',
    'trending gifts Australia',
    'personalised gifts Australia',
    'custom doona cover',
    'personalised doona cover Australia',
    'custom quilt cover Australia',
    'photo quilt cover',
    'personalised quilt cover set',
    'custom photo doona cover',
    'home storage and decor Australia'
  ],
  authors: [{ name: 'Cozy Cubs Australia', url: SITE_URL }],
  creator: 'Cozy Cubs Australia',
  publisher: 'Cozy Cubs Australia',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Cozy Cubs Australia | Home & Living, Trending Finds, Gifts & Custom Bedding',
    description: 'Shop curated home & kitchen essentials, viral trending finds, personalised gifts, and custom Australian doona cover sets.',
    url: SITE_URL,
    siteName: 'Cozy Cubs Australia',
    locale: 'en_AU',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1376,
        height: 768,
        alt: 'Cozy Cubs Australia Home, Gifts & Custom Bedding Store',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cozy Cubs Australia | Home, Trending Finds, Gifts & Custom Bedding',
    description: 'Shop curated home & kitchen essentials, viral trending finds, personalised gifts, and custom Australian bedding.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: 'Cozy Cubs Australia',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: 'Australian online store for home & living essentials, trending finds, personalised gifts, and custom made-to-order doona cover sets.',
    telephone: '+61 2 7239 5211',
    email: 'info@cozycubs.au',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sydney',
      addressRegion: 'NSW',
      addressCountry: 'AU',
    },
    currenciesAccepted: 'AUD',
    paymentAccepted: 'Credit Card, Debit Card',
    sameAs: [
      'https://www.facebook.com/cozycubsau/',
      'https://www.instagram.com/ocozycubso',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Cozy Cubs Australia',
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/collections?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en-AU" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        {children}
        <WelcomeOfferPopup />
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && <MetaPixel pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} />}
        {GA_ID && (
          // lazyOnload keeps gtag.js (~200KB) off the main thread until the page is idle; events fired
          // earlier wait in window.dataLayer (see src/lib/analytics.js) and are sent once it loads.
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
            <Script id="ga-init" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
