'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

/** Loads the Meta Pixel and records a PageView on every client-side route change. */
export default function MetaPixel({ pixelId }) {
  const pathname = usePathname();
  const firstView = useRef(true);

  useEffect(() => {
    // The inline snippet sends the first PageView itself.
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    if (typeof window.fbq === 'function') window.fbq('track', 'PageView');
  }, [pathname]);

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
      onReady={() => {
        const queued = window.__metaPixelQueue || [];
        window.__metaPixelQueue = [];
        queued.forEach((args) => window.fbq(...args));
      }}
    >
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(String(pixelId))});
fbq('track', 'PageView');`}
    </Script>
  );
}
