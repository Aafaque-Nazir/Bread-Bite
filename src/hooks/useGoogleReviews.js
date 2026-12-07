import { useEffect, useState } from 'react';
import { normalizeGoogleReviewsPayload } from '../utils/reviews';

const EMPTY_DATA = {
  averageRating: null,
  totalReviewCount: 0,
  profileUrl: '',
  reviews: []
};

let cachedResult = null;
let inflightPromise = null;

async function fetchGoogleReviewsOnce() {
  if (cachedResult) return cachedResult;
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    try {
      const response = await fetch('/api/google-reviews', {
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error('Reviews feed unavailable');
      }

      const raw = await response.json();
      const normalized = normalizeGoogleReviewsPayload(raw);
      cachedResult = normalized;
      return normalized;
    } finally {
      clearTimeout(timeoutId);
      inflightPromise = null;
    }
  })();

  return inflightPromise;
}

/**
 * Loads synced Google Business reviews from /api/google-reviews with in-memory session caching.
 */
export function useGoogleReviews() {
  const [data, setData] = useState(() => cachedResult || EMPTY_DATA);
  const [isLoading, setIsLoading] = useState(!cachedResult);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (cachedResult) return;

    let active = true;
    fetchGoogleReviewsOnce()
      .then((result) => {
        if (!active) return;
        setData(result);
        setHasError(false);
        setIsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setHasError(true);
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return {
    ...data,
    isLoading,
    hasError
  };
}
