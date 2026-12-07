import { ORDER_LINKS } from '../../data/orderLinks.js';
import { normalizeGoogleReviewsPayload } from '../../src/utils/reviews.js';

const NO_STORE_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

/**
 * Fetches live Google Business reviews from Featurable and caches at Netlify's durable CDN
 * so visitor pages stay fast, CSP-compliant ('self'), and within API rate limits.
 */
export default async (req) => {
  if (req.method !== 'GET') {
    return Response.json({ error: 'Method not allowed' }, { status: 405, headers: NO_STORE_HEADERS });
  }

  const widgetId = (typeof Netlify !== 'undefined' && Netlify.env?.get('FEATURABLE_WIDGET_ID'))
    || ORDER_LINKS.featurableWidgetId;

  if (!widgetId) {
    return Response.json(
      { error: 'Widget not configured', reviews: [], totalReviewCount: 0, averageRating: null },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const upstream = await fetch(`https://featurable.com/api/v1/widgets/${encodeURIComponent(widgetId)}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!upstream.ok) {
      return Response.json(
        { error: 'Upstream unavailable', reviews: [], totalReviewCount: 0, averageRating: null },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    const rawJson = await upstream.json();
    const normalized = normalizeGoogleReviewsPayload(rawJson);

    return Response.json(
      {
        success: true,
        ...normalized,
        syncedAt: new Date().toISOString()
      },
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
          'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=43200, stale-while-revalidate=86400'
        }
      }
    );
  } catch {
    return Response.json(
      { error: 'Failed to fetch reviews', reviews: [], totalReviewCount: 0, averageRating: null },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
};

export const config = {
  path: '/api/google-reviews',
  method: ['GET']
};
