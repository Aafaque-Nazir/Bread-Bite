import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaWhatsapp, FaHeart, FaCommentDots, FaMotorcycle, FaGoogle, FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SEO from "../src/components/SEO";
import GoogleReviewsSection from "../src/components/GoogleReviewsSection";
import { ORDER_LINKS } from "../data/orderLinks";
import { STATIC_ROUTES_META } from "../data/seoConfig";

const REVIEWS_META = STATIC_ROUTES_META['/reviews/'];

/**
 * Reviews Page — "First Impressions / Wall of Fame Coming Soon"
 * Designed with bespoke artisan aesthetics for freshly launched kitchen.
 * Transparent, high-trust, and invites real patrons to become founding food critics.
 */
const Reviews = () => {
  const reviewWhatsAppLink = "https://wa.me/919325629256?text=Hi%20Bread%20%26%20Bite!%20I%20just%20ordered%20and%20I%27d%20love%20to%20share%20my%20review%20and%20food%20photo%20for%20the%20website!";
  const orderWhatsAppLink = "https://wa.me/919325629256?text=Hi%20Bread%20%26%20Bite!%20I%20want%20to%20order%20food%20and%20be%20among%20your%20first%20reviewers!";

  const fadeIn = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  return (
    <section className="relative min-h-[calc(100vh-4.5rem)] bg-[#FAF7F2] pt-8 sm:pt-12 pb-24 px-4 sm:px-6 overflow-hidden text-[#181411]">
      <SEO
        title={REVIEWS_META.title}
        description={REVIEWS_META.description}
        url="/reviews/"
        keywords={REVIEWS_META.keywords}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          {/* Heading */}
          <motion.h1 variants={fadeIn} className="text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight font-heading leading-[1.1] mb-4 text-[#181411]">
            Real Reviews From <br />
            <span className="font-italic-accent text-[#B84A1C] text-4xl sm:text-6xl lg:text-7xl">
              Real Customers.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={fadeIn} className="text-xs sm:text-base text-[#574F4A] max-w-xl mx-auto leading-relaxed">
            Every rating here is synced live from our <strong>Google Business Profile</strong>. Order your meal, taste our food, and leave an honest Google review or share a photo on WhatsApp.
          </motion.p>
        </motion.div>

        {/* Live Synced Google Reviews */}
        <div className="mb-14 sm:mb-20">
          <GoogleReviewsSection variant="full" maxReviews={15} />
        </div>

        {/* Central Spotlight Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-2xl mx-auto mb-14 sm:mb-20"
        >
          <div className="relative rounded-3xl bg-white border border-[#EAE4DC] p-6 sm:p-10 shadow-tactile-lg text-center overflow-hidden">
            {/* Steady Gold Stars */}
            <div className="flex items-center justify-center gap-2 text-[#D97706] text-xl sm:text-2xl mb-4 pt-2">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#181411] mb-2 leading-snug">
              Tell Us How You Liked The Food
            </h2>

            <p className="text-xs sm:text-sm text-[#574F4A] max-w-md mx-auto leading-relaxed mb-6">
              "Tried our 500g Chicken Keema, Chicken Korma, hot Tandoori Roti, soft Pav, or burgers? Leave a quick rating on Google or send your food photo to our kitchen on WhatsApp."
            </p>

            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <a
                href={ORDER_LINKS.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto btn-primary py-3 px-6 text-xs uppercase tracking-wider font-bold shadow-tactile-sm justify-center"
              >
                <FaGoogle size={13} />
                <span>Rate Us on Google</span>
              </a>

              <a
                href={reviewWhatsAppLink}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-full sm:w-auto btn-outline py-3 px-5 text-xs uppercase tracking-wider font-bold justify-center"
              >
                <FaCommentDots size={14} />
                <span>Send Photo on WhatsApp</span>
              </a>
            </div>

            <div className="mt-4">
              <a
                href={ORDER_LINKS.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B84A1C] hover:underline"
              >
                <span>Open Bread &amp; Bite Google Business Profile</span>
                <FaExternalLinkAlt size={10} />
              </a>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EAE4DC] flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] text-[#8C827A]">
              <span className="flex items-center gap-1.5">
                <FaMotorcycle className="text-[#B84A1C]" />
                <span>Taloja, Kharghar &amp; Panvel</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <FaHeart className="text-[#2A6A4E]" />
                <span>100% Genuine Reviews</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Concierge Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="artisan-card rounded-3xl p-8 sm:p-12 text-center bg-white max-w-3xl mx-auto border border-[#EAE4DC] shadow-tactile-md"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B84A1C] block mb-2">
            Ready For Dinner?
          </span>
          <h2 className="text-2xl sm:text-4xl font-normal text-[#181411] mb-3 font-heading leading-tight">
            Order your first meal & <span className="font-italic-accent text-[#B84A1C]">taste homestyle gravies.</span>
          </h2>
          <p className="text-[#574F4A] text-xs sm:text-sm mb-7 max-w-lg mx-auto leading-relaxed">
            Generous 500g Chicken Keema, rich Chicken Korma, hot Tandoori Rotis, and soft Pavs delivered hot across Taloja, Kharghar & Panvel.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={orderWhatsAppLink}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="btn-primary py-3.5 px-8 text-xs uppercase tracking-wider font-bold justify-center shadow-tactile-sm"
            >
              <FaWhatsapp size={16} />
              <span>Order on WhatsApp</span>
            </a>
            <Link
              to="/menu/"
              className="btn-outline py-3.5 px-7 text-xs uppercase tracking-wider font-bold justify-center"
            >
              Explore Full Menu
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;