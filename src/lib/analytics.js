// GA4 event names mapped to Meta Pixel standard events.
const META_EVENTS = {
  view_item: 'ViewContent',
  add_to_cart: 'AddToCart',
  begin_checkout: 'InitiateCheckout',
  purchase: 'Purchase'
};

function metaParams(params) {
  const items = params.items || [];
  return {
    currency: params.currency || 'AUD',
    value: Number(params.value) || 0,
    content_type: 'product',
    content_ids: items.map((i) => i.item_id).filter(Boolean),
    contents: items.map((i) => ({ id: i.item_id, quantity: i.quantity || 1, item_price: i.price })),
    num_items: items.reduce((n, i) => n + (i.quantity || 1), 0)
  };
}

/**
 * Sends a GA4 event and, when it maps to one, the matching Meta Pixel event.
 * Each does nothing until its ID env var is set (NEXT_PUBLIC_GA_MEASUREMENT_ID / NEXT_PUBLIC_META_PIXEL_ID).
 */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  // Tracking sits inside the cart and payment flows, so it must never be able to break them.
  try {
    if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
      // sendGAEvent drops events (with a console warning) fired before the GA script creates
      // dataLayer. Queue them instead; gtag.js processes the existing queue when it loads.
      window.dataLayer ||= [];
      window.gtag ||= function gtag() { window.dataLayer.push(arguments); };
      window.gtag('event', name, params);
    }
  } catch (err) {
    console.warn('Analytics event failed:', err);
  }
  try {
    const metaEvent = META_EVENTS[name];
    if (metaEvent && process.env.NEXT_PUBLIC_META_PIXEL_ID) {
      const args = ['track', metaEvent, metaParams(params)];
      // Events fired before the pixel script loads are queued and flushed by <MetaPixel>.
      if (typeof window.fbq === 'function') window.fbq(...args);
      else (window.__metaPixelQueue ||= []).push(args);
    }
  } catch (err) {
    console.warn('Meta Pixel event failed:', err);
  }
}

export function toAnalyticsItem(item) {
  return {
    item_id: item.variationId,
    item_name: item.patternName,
    item_variant: [item.size, item.fabric].filter(Boolean).join(' / ') || item.variationName || undefined,
    price: Number(item.price) || 0,
    quantity: 1
  };
}
