import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronDown, FaArrowRight, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import SEO from '../src/components/SEO';
import {
  STATIC_ROUTES_META,
  OFFICE_LUNCH_TIERS
} from '../data/seoConfig';
import { OFFICE_LUNCH_FAQS } from '../data/faqs';
import {
  DELIVERY_CITIES,
  getInitialPreferredCity,
  savePreferredCity
} from '../data/deliveryCities';
import { LOCATIONS } from '../data/locations';
import {
  sanitizeText,
  sanitizePhone,
  isValidIndianPhone,
  sanitizeSafeUrl
} from '../src/utils/security';
import { EVENTS, trackEvent } from '../src/utils/analytics';
import toast from 'react-hot-toast';

const OFFICE_META = STATIC_ROUTES_META['/office-lunch-navi-mumbai/'];

const OfficeLunch = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [form, setForm] = useState(() => ({
    name: '',
    company: '',
    phone: '',
    city: getInitialPreferredCity('belapur'),
    headcount: '2–4 Colleagues',
    notes: ''
  }));

  useEffect(() => {
    savePreferredCity(form.city);
  }, [form.city]);

  const selectedCity = DELIVERY_CITIES[form.city] || DELIVERY_CITIES.belapur;

  const handleInquiry = (e) => {
    e.preventDefault();
    const cleanName = sanitizeText(form.name, 60);
    const cleanCompany = sanitizeText(form.company, 80);
    const cleanPhone = sanitizePhone(form.phone);
    const cleanNotes = sanitizeText(form.notes, 350);

    if (cleanName.length < 2) {
      toast.error('Please enter your name');
      return;
    }
    if (!isValidIndianPhone(cleanPhone)) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    const msg = `OFFICE LUNCH ORDER — BREAD & BITE\n\n*Name:* ${cleanName}${cleanCompany ? `\n*Office / Team:* ${cleanCompany}` : ''}\n*Phone:* +91 ${cleanPhone}\n*Delivery Area:* ${selectedCity.name} (${selectedCity.time})\n*Team Size:* ${form.headcount}\n*Lunch Slot:* 11:15 AM – 3:30 PM\n\n*Meal Preferences:* ${cleanNotes || 'Please suggest 500g Chicken Keema / Korma & Roti combos for our office lunch.'}`;

    const url = sanitizeSafeUrl(
      `https://wa.me/919325629256?text=${encodeURIComponent(msg)}`,
      'https://wa.me/919325629256'
    );
    trackEvent(EVENTS.OFFICE_LUNCH_SUBMIT);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="min-h-screen bg-[#FAF7F2] text-[#181411] pt-8 sm:pt-12 pb-24 px-4 sm:px-6">
      <SEO
        title={OFFICE_META.title}
        description={OFFICE_META.description}
        url="/office-lunch-navi-mumbai/"
        keywords={OFFICE_META.keywords}
        breadcrumbs={[{ name: 'Office Lunch Delivery', path: '/office-lunch-navi-mumbai/' }]}
        areaServed={{
          name: 'CBD Belapur, Kharghar & Taloja MIDC',
          fullName: 'CBD Belapur, Kharghar, Taloja MIDC, Kamothe, Kalamboli & Panvel, Navi Mumbai',
          pinCode: '400614',
          serviceName: 'Office Lunch & Corporate Meal Delivery in Navi Mumbai — Bread & Bite'
        }}
        faqs={OFFICE_LUNCH_FAQS}
      />

      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1.5 text-xs text-[#8C827A]">
            <li><Link to="/" className="hover:text-[#B84A1C]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#181411] font-semibold">Office Lunch Delivery</li>
          </ol>
        </nav>

        <header className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B84A1C] block mb-2">
            Lunch Slot: 11:15 AM – 3:30 PM · Navi Mumbai
          </span>
          <h1 className="text-3xl sm:text-5xl font-heading text-[#181411] leading-tight mb-4">
            Hot Homestyle Office Lunch Delivery in <span className="font-italic-accent text-[#B84A1C]">Navi Mumbai</span>
          </h1>
          <p className="text-sm sm:text-base text-[#574F4A] leading-relaxed mb-6">
            Full 500g portions of 100% Halal Chicken Keema (Kheema), Chicken Korma, hot Tandoori Rotis, and crispy burgers delivered directly to desks in CBD Belapur, Kharghar, Taloja MIDC, and Kalamboli with zero packaging charges.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link to="/menu/" className="btn-primary py-3.5 px-8 text-xs uppercase tracking-wider font-bold justify-center">
              <span>Order Solo or 2-Person Meal</span>
              <FaArrowRight size={10} />
            </Link>
            <a
              href={`https://wa.me/919325629256?text=${encodeURIComponent('Hi Bread & Bite, we want to order office lunch delivery in Navi Mumbai.')}`}
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => trackEvent(EVENTS.WHATSAPP_ORDER_CLICK)}
              className="btn-outline py-3.5 px-7 text-xs uppercase tracking-wider font-bold justify-center"
            >
              <FaWhatsapp size={15} />
              <span>Order Team Lunch on WhatsApp</span>
            </a>
          </div>
        </header>

        {/* Office Lunch Tiers */}
        <section className="grid md:grid-cols-3 gap-6 mb-12">
          {OFFICE_LUNCH_TIERS.map((tier) => (
            <div key={tier.title} className="bg-white border border-[#EAE4DC] rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#B84A1C] block mb-1">
                  {tier.audience}
                </span>
                <h2 className="text-xl font-bold font-heading text-[#181411] mb-2">
                  {tier.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#574F4A] leading-relaxed mb-4">
                  {tier.details}
                </p>
              </div>
              <div className="pt-4 border-t border-[#EAE4DC] flex items-center justify-between">
                <span className="text-base font-bold font-heading text-[#181411]">{tier.price}</span>
                <Link to="/menu/" className="text-xs font-semibold text-[#B84A1C] hover:underline">
                  View Menu
                </Link>
              </div>
            </div>
          ))}
        </section>

        {/* Direct vs Food Apps Comparison Table */}
        <section className="bg-white border border-[#EAE4DC] rounded-3xl p-6 sm:p-8 mb-12">
          <h2 className="text-2xl font-heading text-[#181411] mb-2">
            Why Offices Order Direct Instead of Delivery Apps
          </h2>
          <p className="text-xs sm:text-sm text-[#574F4A] mb-6">
            Clear portion weights, microwave-safe sealed tubs, and direct kitchen pricing every weekday.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#EAE4DC] text-[#8C827A] uppercase text-[11px] tracking-wider">
                  <th className="py-3 pr-4 font-bold">What Matters at Work</th>
                  <th className="py-3 px-4 font-bold text-[#B84A1C]">Bread &amp; Bite Direct</th>
                  <th className="py-3 pl-4 font-bold">Typical App Orders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4DC] text-[#574F4A]">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#181411]">Gravy Portion Size</td>
                  <td className="py-3.5 px-4 font-semibold text-[#181411]">Weighed 500g (feeds 2 adults)</td>
                  <td className="py-3.5 pl-4">200g–250g small containers</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#181411]">Packaging &amp; Platform Fees</td>
                  <td className="py-3.5 px-4 font-semibold text-[#181411]">₹0 Packaging · ₹0 Platform Fee</td>
                  <td className="py-3.5 pl-4">₹25–₹60 extra per order</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#181411]">Reheating &amp; Desk Packing</td>
                  <td className="py-3.5 px-4 font-semibold text-[#181411]">Sealed microwave-safe tubs + warm wrapped rotis</td>
                  <td className="py-3.5 pl-4">Single-bag soggy breads</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#181411]">Sourcing Standard</td>
                  <td className="py-3.5 px-4 font-semibold text-[#181411]">100% Halal fresh chicken + separate veg cookware</td>
                  <td className="py-3.5 pl-4">Often frozen or pre-cooked bases</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Inquiry Form & Coverage */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-7 bg-white border border-[#EAE4DC] rounded-3xl p-6 sm:p-8">
            {!submittedUrl ? (
              <>
                <h2 className="text-2xl font-heading text-[#181411] mb-2">
                  Schedule an Office or Team Lunch
                </h2>
                <p className="text-xs sm:text-sm text-[#574F4A] mb-6">
                  Share your office area and colleague count — we will confirm lunch slot dispatch on WhatsApp.
                </p>
                <form onSubmit={handleInquiry} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8C827A] mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Sameer Deshmukh"
                        className="w-full bg-[#FAF7F2] border border-[#EAE4DC] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#B84A1C]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8C827A] mb-1.5">
                        10-Digit Mobile
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={15}
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="98XXXXXXXX"
                        className="w-full bg-[#FAF7F2] border border-[#EAE4DC] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#B84A1C]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8C827A] mb-1.5">
                        Office Area
                      </label>
                      <select
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#EAE4DC] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B84A1C]"
                      >
                        {Object.values(DELIVERY_CITIES).map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8C827A] mb-1.5">
                        Team Size
                      </label>
                      <select
                        value={form.headcount}
                        onChange={(e) => setForm({ ...form, headcount: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#EAE4DC] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B84A1C]"
                      >
                        <option>1 Person (Solo Meal)</option>
                        <option>2–4 Colleagues</option>
                        <option>5–10 Colleagues</option>
                        <option>11–25 Colleagues</option>
                        <option>25+ Corporate Team</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8C827A] mb-1.5">
                        Office / Building
                      </label>
                      <input
                        type="text"
                        maxLength={80}
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="e.g. NMMC / MIDC Plot"
                        className="w-full bg-[#FAF7F2] border border-[#EAE4DC] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B84A1C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8C827A] mb-1.5">
                      Dishes or Timing Notes
                    </label>
                    <textarea
                      rows={3}
                      maxLength={350}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="e.g. Need 3 Keema Pav Meals + 2 Chicken Korma & Roti Meals by 1:15 PM"
                      className="w-full bg-[#FAF7F2] border border-[#EAE4DC] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#B84A1C] resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-3.5 text-xs uppercase tracking-wider cursor-pointer">
                    <span>Confirm Office Lunch on WhatsApp</span>
                    <FaArrowRight size={10} />
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 bg-[#EEF6F2] text-[#2A6A4E] rounded-full flex items-center justify-center text-2xl mx-auto border border-[#2A6A4E]/30">
                  <FaCheckCircle />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#181411]">
                  Office Lunch Request Ready
                </h2>
                <p className="text-xs sm:text-sm text-[#574F4A] max-w-sm mx-auto leading-relaxed">
                  Your message is formatted for +91 93256 29256. If WhatsApp did not open automatically, tap below:
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="btn-primary py-3 px-6 text-xs uppercase font-bold"
                  >
                    <FaWhatsapp size={14} />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl('')}
                    className="btn-outline py-3 px-5 text-xs uppercase font-bold cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#EAE4DC] rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading text-[#181411]">
              Office Delivery Hubs
            </h2>
            <p className="text-xs sm:text-sm text-[#574F4A] leading-relaxed">
              Dispatched fresh from Sector 11, Taloja Phase 1 during Lunch (11:15 AM – 3:30 PM IST).
            </p>
            <ul className="space-y-2.5 text-xs">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    to={`/${loc.slug}/`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] hover:border-[#B84A1C] transition-colors"
                  >
                    <span className="font-semibold text-[#181411]">{loc.name}</span>
                    <span className="text-[#574F4A]">{loc.deliveryTime} mins · Free ₹{loc.pricing?.freeAbove}+</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#EAE4DC] text-xs text-[#574F4A]">
              Planning an office celebration for 15–100+ staff?{' '}
              <Link to="/party-orders/" className="text-[#B84A1C] font-semibold hover:underline">
                Use our Party Quote Calculator &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Office Lunch FAQs */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading text-[#181411] text-center mb-6">
            Office Lunch Delivery FAQs
          </h2>
          <div className="space-y-3">
            {OFFICE_LUNCH_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white border border-[#EAE4DC] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold font-heading text-[#181411]">
                      {faq.question}
                    </span>
                    <FaChevronDown
                      size={11}
                      className={`text-[#8C827A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#B84A1C]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#574F4A] leading-relaxed border-t border-[#EAE4DC]/70">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
};

export default OfficeLunch;
