import { sanitizeText } from './security.js';

const STAR_ENUM_MAP = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5
};

/**
 * Parses numeric or enum Google star ratings into a clamped 1..5 integer.
 * @param {number|string|undefined} rawRating
 * @returns {number}
 */
export function parseStarRating(rawRating) {
  if (typeof rawRating === 'number' && Number.isFinite(rawRating)) {
    return Math.max(1, Math.min(5, Math.round(rawRating)));
  }
  if (typeof rawRating === 'string') {
    const upper = rawRating.trim().toUpperCase();
    if (STAR_ENUM_MAP[upper]) return STAR_ENUM_MAP[upper];
    const numeric = Number(upper);
    if (Number.isFinite(numeric) && numeric >= 1 && numeric <= 5) {
      return Math.round(numeric);
    }
  }
  return 5;
}

/**
 * Formats an ISO timestamp into a concise relative string when the API omits one.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatRelativeDate(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '';
  const timeMs = Date.parse(isoDate);
  if (!Number.isFinite(timeMs)) return '';

  const diffSeconds = Math.max(0, Math.floor((Date.now() - timeMs) / 1000));
  if (diffSeconds < 60) return 'Just now';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;

  try {
    return new Date(timeMs).toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return '';
  }
}

/**
 * Allows only trusted Google avatar hosts over HTTPS so CSP img-src never fails.
 * @param {string} rawUrl
 * @returns {string}
 */
export function sanitizeAvatarUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' && parsed.hostname.endsWith('.googleusercontent.com')) {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Normalizes either our Netlify Function response or raw Featurable widget JSON
 * into a single predictable contract for React components.
 * @param {any} payload
 * @returns {{ averageRating: number|null, totalReviewCount: number, profileUrl: string, reviews: Array }}
 */
export function normalizeGoogleReviewsPayload(payload) {
  const root = payload?.widget && typeof payload.widget === 'object' ? payload.widget : payload;
  const rawReviews = Array.isArray(root?.reviews) ? root.reviews : [];

  const reviews = rawReviews
    .map((item, idx) => {
      if (!item || typeof item !== 'object') return null;

      const authorName = sanitizeText(
        item.authorName || item.reviewer?.displayName || item.reviewer?.name || 'Google Customer',
        60
      ) || 'Google Customer';

      const rating = parseStarRating(item.rating ?? item.starRating);
      const comment = sanitizeText(item.comment || item.text || '', 600);
      const createTime = typeof item.createTime === 'string'
        ? item.createTime
        : (typeof item.publishedAt === 'string' ? item.publishedAt : '');
      const relativeTime = sanitizeText(
        item.relativeTime || item.relativePublishTimeDescription || formatRelativeDate(createTime),
        40
      );
      const avatarUrl = sanitizeAvatarUrl(
        item.avatarUrl || item.reviewer?.profilePhotoUrl || item.reviewer?.avatarUrl || item.profilePhotoUrl
      );

      return {
        id: sanitizeText(String(item.id || item.reviewId || item.name || `google-review-${idx}`), 120),
        authorName,
        avatarUrl,
        rating,
        comment,
        createTime,
        relativeTime
      };
    })
    .filter(Boolean);

  const rawTotal = Number(root?.totalReviewCount);
  const totalReviewCount = Number.isFinite(rawTotal) && rawTotal >= reviews.length
    ? rawTotal
    : reviews.length;

  const rawAverage = Number(root?.averageRating);
  let averageRating = Number.isFinite(rawAverage) && rawAverage > 0 && rawAverage <= 5
    ? Number(rawAverage.toFixed(1))
    : null;

  if (averageRating === null && reviews.length > 0) {
    const sum = reviews.reduce((acc, rev) => acc + rev.rating, 0);
    averageRating = Number((sum / reviews.length).toFixed(1));
  }

  return {
    averageRating,
    totalReviewCount,
    profileUrl: typeof root?.profileUrl === 'string' ? root.profileUrl : '',
    reviews
  };
}
