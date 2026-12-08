/**
 * Lightweight event tracking wrapper for Ahrefs Web Analytics.
 * Fails silently when analytics is disabled, blocked, or running in SSR/prerender.
 */
export const EVENTS = {
  ADD_TO_CART: 'add_to_cart',
  CHECKOUT_WHATSAPP: 'checkout_whatsapp',
  WHATSAPP_ORDER_CLICK: 'whatsapp_order_click',
  PARTY_QUOTE_SUBMIT: 'party_quote_submit',
  OFFICE_LUNCH_SUBMIT: 'office_lunch_submit',
  SWIGGY_CLICK: 'swiggy_click',
  ZOMATO_CLICK: 'zomato_click',
  PHONE_CLICK: 'phone_click',
};

export function trackEvent(eventName) {
  if (typeof window === 'undefined' || !eventName) return;
  try {
    if (window.AhrefsAnalytics && typeof window.AhrefsAnalytics.sendEvent === 'function') {
      window.AhrefsAnalytics.sendEvent(eventName);
    }
  } catch {
    // Ignore third-party analytics errors so checkout/ordering never blocks
  }
}
