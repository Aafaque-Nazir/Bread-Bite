import React, { useState } from 'react';
import { FaStar, FaGoogle, FaExternalLinkAlt, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { ORDER_LINKS } from '../../data/orderLinks';

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'G';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const ReviewAvatar = ({ name, avatarUrl }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={`${name} avatar`}
        width={40}
        height={40}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-10 h-10 rounded-full object-cover border border-[#EAE4DC] shrink-0 bg-[#FAF7F2]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-10 h-10 rounded-full bg-[#FDF3ED] border border-[#B84A1C]/20 text-[#B84A1C] font-bold text-xs flex items-center justify-center shrink-0"
    >
      {getInitials(name)}
    </div>
  );
};

const ReviewCardSkeleton = () => (
  <div className="rounded-2xl bg-white border border-[#EAE4DC] p-5 sm:p-6 animate-pulse">
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#F4EFE6]" />
        <div className="space-y-1.5">
          <div className="h-3.5 w-24 rounded bg-[#F4EFE6]" />
          <div className="h-2.5 w-16 rounded bg-[#F4EFE6]" />
        </div>
      </div>
      <div className="w-5 h-5 rounded-full bg-[#F4EFE6]" />
    </div>
    <div className="flex gap-1 mb-3">
      {[...Array(5)].map((_, idx) => (
        <div key={idx} className="w-3.5 h-3.5 rounded bg-[#F4EFE6]" />
      ))}
    </div>
    <div className="h-3 w-3/4 rounded bg-[#F4EFE6]" />
  </div>
);

const ReviewCard = ({ review }) => {
  const hasComment = Boolean(review.comment && review.comment.trim().length > 0);

  return (
    <article className="artisan-card rounded-2xl p-5 sm:p-6 bg-white flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <ReviewAvatar name={review.authorName} avatarUrl={review.avatarUrl} />
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#181411] font-heading truncate">
                {review.authorName}
              </h3>
              <p className="text-[11px] text-[#8C827A] truncate">
                {review.relativeTime || 'Google Review'}
              </p>
            </div>
          </div>

          <span
            title="Verified Google Review"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#EAE4DC] text-[10px] font-semibold text-[#574F4A] shrink-0"
          >
            <FaGoogle className="text-[#4285F4]" size={10} />
            <span>Google</span>
          </span>
        </div>

        <div className="flex items-center gap-1 text-[#D97706] mb-3" aria-label={`Rated ${review.rating} out of 5 stars`}>
          {[...Array(5)].map((_, idx) => (
            <FaStar
              key={idx}
              size={13}
              className={idx < review.rating ? 'text-[#D97706]' : 'text-[#EAE4DC]'}
            />
          ))}
        </div>

        {hasComment ? (
          <p className="text-xs sm:text-sm text-[#574F4A] leading-relaxed break-words">
            “{review.comment}”
          </p>
        ) : (
          <p className="text-xs text-[#8C827A] italic">
            Rated {review.rating}/5 stars on Google Business Profile.
          </p>
        )}
      </div>

      <div className="pt-3 border-t border-[#EAE4DC]/70 flex items-center justify-between text-[11px] text-[#8C827A]">
        <span className="inline-flex items-center gap-1 text-[#2A6A4E] font-medium">
          <FaCheckCircle size={10} />
          <span>Verified Rating</span>
        </span>
        <a
          href={ORDER_LINKS.googleProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#B84A1C] hover:underline inline-flex items-center gap-1"
        >
          <span>View</span>
          <FaExternalLinkAlt size={9} />
        </a>
      </div>
    </article>
  );
};

const GoogleReviewsSection = ({
  variant = 'full',
  maxReviews = 15,
  showSectionHeader = true
}) => {
  const { averageRating, totalReviewCount, reviews, isLoading, hasError } = useGoogleReviews();
  const visibleReviews = reviews.slice(0, maxReviews);

  const gridClass = visibleReviews.length === 1
    ? 'grid grid-cols-1 max-w-md mx-auto gap-5'
    : visibleReviews.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-5'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';

  const displayRating = averageRating ? averageRating.toFixed(1) : null;

  return (
    <div className="w-full">
      {showSectionHeader && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B84A1C] block mb-1.5">
              Verified on Google Maps
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#181411] font-heading tracking-tight leading-tight">
              What Customers Say on{' '}
              <span className="font-italic-accent text-[#B84A1C]">Google</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={ORDER_LINKS.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#EAE4DC] hover:border-[#B84A1C] text-xs font-semibold text-[#181411] transition-colors"
            >
              <FaGoogle className="text-[#4285F4]" size={13} />
              {displayRating ? (
                <>
                  <span>{displayRating}</span>
                  <span className="flex items-center gap-0.5 text-[#D97706]">
                    <FaStar size={11} />
                  </span>
                  {totalReviewCount > 0 && (
                    <span className="text-[#8C827A]">({totalReviewCount} reviews)</span>
                  )}
                </>
              ) : (
                <span>Google Profile</span>
              )}
              <FaExternalLinkAlt size={9} className="text-[#8C827A]" />
            </a>

            <a
              href={ORDER_LINKS.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2.5 px-4 text-xs font-bold uppercase tracking-wider"
            >
              <FaStar size={11} />
              <span>Rate Us on Google</span>
            </a>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <ReviewCardSkeleton />
          <ReviewCardSkeleton />
        </div>
      ) : visibleReviews.length > 0 ? (
        <div className={gridClass}>
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto rounded-2xl bg-white border border-[#EAE4DC] p-6 sm:p-8 text-center">
          <div className="inline-flex items-center justify-center gap-1.5 text-[#D97706] mb-2">
            {[...Array(5)].map((_, idx) => (
              <FaStar key={idx} size={16} />
            ))}
          </div>
          <h3 className="text-lg sm:text-xl font-bold font-heading text-[#181411] mb-1.5">
            Rated on Google Business Profile
          </h3>
          <p className="text-xs sm:text-sm text-[#574F4A] max-w-md mx-auto mb-5 leading-relaxed">
            {hasError
              ? 'Live Google reviews could not load right now. View our verified listing directly on Google.'
              : 'Read verified customer ratings on our Google profile or leave your own review.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={ORDER_LINKS.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto btn-outline py-2.5 px-5 text-xs font-bold uppercase tracking-wider justify-center"
            >
              <FaGoogle className="text-[#4285F4]" size={13} />
              <span>View Google Profile</span>
              <FaExternalLinkAlt size={9} />
            </a>
            <a
              href={ORDER_LINKS.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto btn-primary py-2.5 px-5 text-xs font-bold uppercase tracking-wider justify-center"
            >
              <FaStar size={11} />
              <span>Write a Review</span>
            </a>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8C827A]">
        <span>
          Synced from Google Business Profile ·{' '}
          <a
            href="https://featurable.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#181411] underline decoration-[#EAE4DC]"
          >
            Powered by Featurable
          </a>
        </span>

        {variant === 'compact' ? (
          <Link
            to="/reviews/"
            className="font-semibold text-[#B84A1C] hover:underline inline-flex items-center gap-1.5"
          >
            <span>See all reviews &amp; leave feedback</span>
            <FaArrowRight size={10} />
          </Link>
        ) : (
          <a
            href={ORDER_LINKS.googleProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#B84A1C] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Verify on Google Maps</span>
            <FaExternalLinkAlt size={9} />
          </a>
        )}
      </div>
    </div>
  );
};

export default GoogleReviewsSection;
