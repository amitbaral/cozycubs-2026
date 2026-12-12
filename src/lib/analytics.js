import { sendGAEvent } from '@next/third-parties/google';

/** Sends a GA4 event. Does nothing until NEXT_PUBLIC_GA_MEASUREMENT_ID is set (which is also what loads GA in app/layout.jsx). */
export function trackEvent(name, params = {}) {
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  // Tracking sits inside the cart and payment flows, so it must never be able to break them.
  try {
    sendGAEvent('event', name, params);
  } catch (err) {
    console.warn('Analytics event failed:', err);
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
