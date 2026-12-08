import React from 'react';
import { FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaGoogle, FaStar } from 'react-icons/fa';
import { SiSwiggy, SiZomato } from 'react-icons/si';
import { NavLink } from 'react-router-dom';
import { LOCATIONS } from '../../data/locations';
import { ORDER_LINKS } from '../../data/orderLinks';
import { EVENTS, trackEvent } from '../utils/analytics';

const Footer = () => {
  return (
    <footer className="bg-[#181411] text-[#EAE4DC] border-t border-[#26211D] relative overflow-hidden pt-14 sm:pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 mb-12 sm:mb-16">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center p-2 shadow-xs border border-[#26211D]">
                <img src="/logo.webp" alt="Bread & Bite" width={44} height={44} className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-white font-heading">
                  Bread <span className="text-[#B84A1C] font-normal italic">&</span> Bite
                </span>
                <span className="text-[9px] text-[#8C827A] font-semibold tracking-[0.25em] uppercase mt-0.5">
                  Cloud Kitchen · Navi Mumbai
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#A89E94] max-w-sm">
              500g Chicken Keema, Chicken Korma, hot Tandoori Roti, soft Pav, burgers, and crispy fries delivered hot across Navi Mumbai.
            </p>

            <div className="space-y-3 pt-1">
              <span className="text-[10px] text-[#8C827A] uppercase tracking-wider font-semibold block">
                Also order on:
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={ORDER_LINKS.swiggy}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  onClick={() => trackEvent(EVENTS.SWIGGY_CLICK)}
                  aria-label="Order Bread & Bite on Swiggy"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#26211D] border border-white/10 text-white hover:border-[#FC8019] hover:bg-[#FC8019]/10 text-xs font-semibold transition-all group"
                >
                  <SiSwiggy className="text-[#FC8019] text-base group-hover:scale-110 transition-transform" />
                  <span>Swiggy</span>
                </a>
                <a
                  href={ORDER_LINKS.zomato}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  onClick={() => trackEvent(EVENTS.ZOMATO_CLICK)}
                  aria-label="Order Bread & Bite on Zomato"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#26211D] border border-white/10 text-white hover:border-[#E23744] hover:bg-[#E23744]/10 text-xs font-semibold transition-all group"
                >
                  <SiZomato className="text-[#E23744] text-base group-hover:scale-110 transition-transform" />
                  <span>Zomato</span>
                </a>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={ORDER_LINKS.whatsappUrl}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  onClick={() => trackEvent(EVENTS.WHATSAPP_ORDER_CLICK)}
                  aria-label="Order on WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#26211D] border border-white/5 flex items-center justify-center text-[#EAE4DC] hover:bg-[#25D366] hover:text-white transition-all"
                >
                  <FaWhatsapp size={15} />
                </a>
                <a
                  href={ORDER_LINKS.instagram}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Follow us on Instagram"
                  className="w-9 h-9 rounded-full bg-[#26211D] border border-white/5 flex items-center justify-center text-[#EAE4DC] hover:bg-[#E1306C] hover:text-white transition-all"
                >
                  <FaInstagram size={15} />
                </a>
                <a
                  href={ORDER_LINKS.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bread & Bite Google Business Profile"
                  className="w-9 h-9 rounded-full bg-[#26211D] border border-white/5 flex items-center justify-center text-[#EAE4DC] hover:bg-[#4285F4] hover:text-white transition-all"
                >
                  <FaGoogle size={14} />
                </a>
                <a
                  href={ORDER_LINKS.googleReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rate Bread & Bite on Google"
                  className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-[#26211D] border border-white/10 text-xs font-semibold text-[#EAE4DC] hover:border-[#D97706] hover:text-white transition-all"
                >
                  <FaStar className="text-[#D97706]" size={11} />
                  <span>Rate on Google</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.18em] mb-5 font-heading">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Home', path: '/' },
                { name: 'Kitchen Menu', path: '/menu/' },
                { name: 'Office Lunch', path: '/office-lunch-navi-mumbai/' },
                { name: 'Party & Bulk Orders', path: '/party-orders/' },
                { name: 'Customer Reviews', path: '/reviews/' },
                { name: 'About Our Kitchen', path: '/about/' },
                { name: 'Contact & Orders', path: '/contact/' }
              ].map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className="text-[#A89E94] hover:text-white transition-colors"
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery Areas Column (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.18em] mb-5 font-heading">
              Delivery Areas
            </h4>
            <ul className="space-y-2.5 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <NavLink
                    to={`/${loc.slug}/`}
                    className="text-[#A89E94] hover:text-[#B84A1C] transition-colors flex items-center justify-between group text-xs"
                  >
                    <span>{loc.name} Delivery</span>
                    <span className="text-[10px] text-[#8C827A] group-hover:text-white transition-colors">{loc.deliveryTime}m</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Kitchen Hours & Location (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.18em] mb-5 font-heading">
              Our Kitchen
            </h4>
            <ul className="space-y-3.5 text-xs text-[#A89E94]">
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-[#B84A1C] mt-0.5 shrink-0" size={13} />
                <a
                  href={ORDER_LINKS.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Shop 12, Ground Floor, Sector 11, Taloja Phase 1, Navi Mumbai 410208
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaClock className="text-[#B84A1C] mt-0.5 shrink-0" size={13} />
                <div>
                  <span className="text-white font-medium block">2 Daily Operational Slots:</span>
                  <span>Lunch: 11:15 AM – 3:30 PM</span>
                  <span className="block">Dinner: 7:00 PM – 10:15 PM</span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-[#B84A1C] shrink-0" size={13} />
                <a href="tel:+919325629256" onClick={() => trackEvent(EVENTS.PHONE_CLICK)} className="hover:text-white transition-colors">
                  +91 93256 29256
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="text-[#B84A1C] shrink-0" size={13} />
                <a href="mailto:breadandbite777@gmail.com" className="hover:text-white transition-colors">
                  breadandbite777@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Local Delivery Coverage SEO Bar */}
        <div className="pt-6 pb-6 border-t border-[#26211D]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#A89E94]">
            <span className="text-white font-semibold uppercase tracking-wider text-[11px] shrink-0">
              Navi Mumbai Delivery Areas:
            </span>
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              {LOCATIONS.map((loc) => (
                <NavLink
                  key={loc.slug}
                  to={`/${loc.slug}/`}
                  className="bg-[#201B17] px-2.5 py-1 rounded-md border border-[#2E2822] text-[#A89E94] hover:text-white hover:border-[#B84A1C] hover:bg-[#2A231E] transition-all"
                >
                  {loc.name} ({loc.deliveryTime}m)
                </NavLink>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#26211D] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C827A]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p>© {new Date().getFullYear()} Bread & Bite. All rights reserved.</p>
            <div className="flex items-center gap-3 text-[11px]">
              <NavLink to="/privacy/" className="hover:text-white transition-colors">Privacy Policy</NavLink>
              <span>·</span>
              <NavLink to="/terms/" className="hover:text-white transition-colors">Terms of Service</NavLink>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span>FSSAI Certified Cloud Kitchen · 100% Halal Fresh Chicken</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
