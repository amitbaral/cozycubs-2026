export default function manifest() {
  return {
    name: 'Cozy Cubs Australia | Custom Bedding Studio',
    short_name: 'Cozy Cubs',
    description: 'Design custom printed doona covers and bedding sets online in Australia.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F4F7',
    theme_color: '#002169',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
