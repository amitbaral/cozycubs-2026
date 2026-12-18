import { IMAGE_HOSTS } from './src/lib/imageHosts.js';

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
  async redirects() {
    return [
      // Browsers and crawlers request /favicon.ico regardless of the <link rel="icon">; avoid a 404.
      { source: '/favicon.ico', destination: '/favicon.svg', permanent: true },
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
    ];
  },
};

export default nextConfig;
