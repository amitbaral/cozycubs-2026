import { readFileSync } from 'node:fs';
import { IMAGE_HOSTS } from './src/lib/imageHosts.js';

// Old Shopify URLs (/products/<handle>, /pages/..., /policies/...) mapped to their new pages.
// Built from the Search Console "Not found (404)" export by matching handles to the live sitemap.
const LEGACY_REDIRECTS = JSON.parse(readFileSync(new URL('./src/data/legacyRedirects.json', import.meta.url), 'utf8'));

// script-src/connect-src/frame-src are deliberately not restricted here: Square's card form and bank 3-D Secure
// challenges load from third-party origins, and a too-tight policy would silently block payments.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" }
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({ protocol: 'https', hostname })),
    // A short list of widths keeps srcset markup small on the 100+ image catalog pages and limits billed transformations.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 256, 384],
    // Square serves each photo from a content-hashed URL, so an optimised copy never goes stale.
    minimumCacheTTL: 2678400
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async rewrites() {
    return [
      {
        source: '/.well-known/apple-developer-merchantid-domain-association',
        destination: 'https://app.squareup.com/digital-wallets/apple-pay/apple-developer-merchantid-domain-association'
      }
    ];
  },
  async redirects() {
    return [
      // /favicon.ico used to redirect permanently to /favicon.svg, so browsers may still ask for the SVG.
      // Do not point this at /favicon.ico: with that cached redirect it would loop.
      { source: '/favicon.svg', destination: '/icon.png', permanent: true },
      {
        source: '/policies/privacy-policy',
        destination: '/privacy',
        permanent: true,
      },
      {
        source: '/policies/terms-of-service',
        destination: '/terms',
        permanent: true,
      },
      ...Object.entries(LEGACY_REDIRECTS).map(([source, destination]) => ({ source, destination, permanent: true })),
      // Shopify also linked products under a collection; and any old product handle not in the map lands on the shop.
      { source: '/collections/:c/products/:handle', destination: '/products/:handle', permanent: true },
      { source: '/products/:handle', destination: '/collections', permanent: true },
      { source: '/pages/:slug', destination: '/', permanent: true },
      { source: '/policies/:slug', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
