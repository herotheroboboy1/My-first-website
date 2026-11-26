import React, { useState } from 'react';
import {
  PhoneCall,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  Send,
  Instagram,
  Facebook,
  Youtube,
  CheckCircle,
  ShieldAlert,
  Calendar,
  Users
} from 'lucide-react';
import { RESTAURANT_INFO, FAQS } from '../data/restaurantData';
import { supabase } from '../lib/supabase';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'inquiry', // inquiry or table_booking
    guests: '2',
    date: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; phone: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    if (!trimmedName || !trimmedPhone) return;

    setSubmitError(null);

    if (!supabase) {
      setSubmitError('Database connection is not configured yet. Please set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('contact_submissions').insert([
        {
          name: trimmedName,
          phone: trimmedPhone,
          submission_type: formData.type === 'table_booking' ? 'table_booking' : 'inquiry',
          guests: formData.type === 'table_booking' ? formData.guests : null,
          preferred_date: formData.type === 'table_booking' ? (formData.date.trim() || null) : null,
          message: formData.message.trim() || null
        }
      ]);

      if (error) {
        setSubmitError(error.message || 'Unable to save submission. Please try again.');
        return;
      }

      setSubmittedInfo({ name: trimmedName, phone: trimmedPhone });
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        type: 'inquiry',
        guests: '2',
        date: '',
        message: ''
      });
      setTimeout(() => {
        setSubmitted(false);
        setSubmittedInfo(null);
      }, 4000);
    } catch {
      setSubmitError('Network error while saving your submission. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[#121212] border-t border-gray-900">
      {/* Background Lighting */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-[#F5B82E]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 bg-[#E62429]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e1e1e] border border-gray-800 text-[#E62429] text-xs font-bold uppercase tracking-widest mb-3">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>DIRECT COMMS CHANNEL</span>
          </div>

          <h2 className="font-superhero text-5xl sm:text-6xl md:text-7xl text-white tracking-wider leading-none mb-4">
            NEED BACKUP? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B82E] via-[#ffd56b] to-[#E62429]">
              WE'RE JUST A CALL AWAY!
            </span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg font-light">
            Whether booking a superhero squad table, organizing a birthday, or inquiring about catering in Agra—our comms line is live.
          </p>
        </div>

        {/* Content Columns: Info & Map on Left, Form & FAQs on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Coordinates & Direct Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#181818] border border-gray-800 shadow-xl space-y-6">
              <div>
                <span className="text-xs font-condensed tracking-widest uppercase font-bold text-[#F5B82E]">
                  HEADQUARTERS HQ
                </span>
                <h3 className="font-superhero text-3xl text-white tracking-wide mt-1">
                  {RESTAURANT_INFO.name}
                </h3>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4 text-sm text-gray-300">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-[#222] text-[#E62429] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-condensed text-base tracking-wide uppercase">
                      Agra Location
                    </strong>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {RESTAURANT_INFO.address.street}, {RESTAURANT_INFO.address.city}, {RESTAURANT_INFO.address.state} - {RESTAURANT_INFO.address.pincode}, India.
                    </p>
                    <span className="text-[11px] text-[#F5B82E] mt-1 block font-medium">
                      ★ {RESTAURANT_INFO.address.landmark}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-[#222] text-[#F5B82E] shrink-0 mt-0.5">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-condensed text-base tracking-wide uppercase">
                      Superhero Hotline
                    </strong>
                    <a
                      href={`tel:${RESTAURANT_INFO.phone}`}
                      className="text-white font-mono font-bold hover:text-[#F5B82E] text-base"
                    >
                      {RESTAURANT_INFO.formattedPhone}
                    </a>
                    <span className="text-[11px] text-gray-500 block">
                      Direct Kitchen &amp; Home Delivery Support
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-[#222] text-[#E62429] shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-condensed text-base tracking-wide uppercase">
                      Operating Hours
                    </strong>
                    <p className="text-gray-300 text-xs">
                      {RESTAURANT_INFO.timings.days}: {RESTAURANT_INFO.timings.hours}
                    </p>
                    <span className="text-[11px] text-gray-500 block">
                      Kitchen accepts orders until {RESTAURANT_INFO.timings.kitchenCloses}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Call Now & WhatsApp */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#E62429] hover:bg-[#c7181c] text-white font-condensed text-base font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(230,36,41,0.3)]"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Now</span>
                </a>

                <a
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=Hi%20The%20Golden%20Food,%20I%20would%20like%20to%20inquire%20about%20your%20menu%20and%20tables.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-condensed text-base font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                <span className="text-xs font-condensed uppercase tracking-wider text-gray-400 font-bold">
                  Connect on Socials:
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={RESTAURANT_INFO.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2 rounded-lg bg-[#222] text-gray-400 hover:text-[#E62429] hover:bg-[#282828] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2 rounded-lg bg-[#222] text-gray-400 hover:text-[#F5B82E] hover:bg-[#282828] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="p-2 rounded-lg bg-[#222] text-gray-400 hover:text-red-500 hover:bg-[#282828] transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Container */}
            <div className="rounded-2xl overflow-hidden border border-gray-800 bg-[#181818] shadow-lg">
              <div className="p-3 bg-[#1e1e1e] border-b border-gray-800 flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center gap-1.5 font-condensed uppercase tracking-wider font-bold">
                  <MapPin className="w-3.5 h-3.5 text-[#E62429]" />
                  <span>Interactive Map · Fatehabad Road, Agra</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Fatehabad+Road+Agra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5B82E] hover:underline"
                >
                  Open in Maps
                </a>
              </div>
              <div className="relative h-56 w-full">
                <iframe
                  title="The Golden Food Agra Location Map"
                  src={RESTAURANT_INFO.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Contact / Table Reservation Form & FAQs */}
          <div className="lg:col-span-7 space-y-8">
            {/* Form Container */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#181818] border border-gray-800 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-condensed tracking-widest uppercase font-bold text-[#E62429]">
                    TRANSMISSION TERMINAL
                  </span>
                  <h3 className="font-superhero text-3xl text-white tracking-wide">
                    SEND A MESSAGE OR BOOK A TABLE
                  </h3>
                </div>

                {/* Form Mode Selector */}
                <div className="flex bg-[#121212] p-1 rounded-lg border border-gray-800 text-xs font-condensed uppercase tracking-wider font-bold">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'inquiry' })}
                    className={`px-3 py-1.5 rounded ${
                      formData.type === 'inquiry'
                        ? 'bg-[#E62429] text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Quick Query
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'table_booking' })}
                    className={`px-3 py-1.5 rounded ${
                      formData.type === 'table_booking'
                        ? 'bg-[#F5B82E] text-black'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Reserve Table
                  </button>
                </div>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                    <CheckCircle className="w-9 h-9" />
                  </div>
                  <h4 className="font-superhero text-3xl text-white tracking-wide">
                    COMMUNICATION RECEIVED!
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-300 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{submittedInfo?.name || 'Hero'}</strong>. Our team in Agra has received your message and will call you on <strong className="text-[#F5B82E]">{submittedInfo?.phone}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-condensed tracking-wider uppercase text-gray-300 font-bold block mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#121212] border border-gray-700 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-condensed tracking-wider uppercase text-gray-300 font-bold block mb-1">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="10-digit Phone Number"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#121212] border border-gray-700 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                      />
                    </div>
                  </div>

                  {formData.type === 'table_booking' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#141414] border border-[#F5B82E]/30">
                      <div>
                        <label className="text-xs font-condensed tracking-wider uppercase text-[#F5B82E] font-bold block mb-1">
                          Number of Heroes (Guests)
                        </label>
                        <select
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-[#1a1a1a] border border-gray-700 text-xs text-white focus:outline-none focus:border-[#F5B82E]"
                        >
                          <option value="1-2">1-2 Guests (Duo Booth)</option>
                          <option value="3-4">3-4 Guests (Squad Table)</option>
                          <option value="5-8">5-8 Guests (Avengers Lounge)</option>
                          <option value="9+">9+ Guests (Party Alliance)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-condensed tracking-wider uppercase text-[#F5B82E] font-bold block mb-1">
                          Date &amp; Preferred Time
                        </label>
                        <input
                          type="text"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          placeholder="e.g. Tonight 8:00 PM"
                          className="w-full px-3 py-2 rounded-lg bg-[#1a1a1a] border border-gray-700 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-condensed tracking-wider uppercase text-gray-300 font-bold block mb-1">
                      Message / Special Requests
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        formData.type === 'table_booking'
                          ? 'Mention any birthday celebration or dietary requests...'
                          : 'Ask anything about our menu, bulk party packs, or cafe events in Agra...'
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#121212] border border-gray-700 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E] resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/60 text-xs text-red-300">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-md bg-gradient-to-r from-[#E62429] to-[#bf181d] hover:from-[#ff2b31] hover:to-[#E62429] disabled:opacity-60 disabled:cursor-not-allowed text-white font-condensed text-lg font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(230,36,41,0.35)] transition-all transform active:scale-98"
                  >
                    <Send className="w-4 h-4 fill-white" />
                    <span>
                      {isSubmitting
                        ? 'Saving Transmission...'
                        : formData.type === 'table_booking'
                        ? 'Confirm Reservation Request'
                        : 'Transmit Message'}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Quick FAQs accordion */}
            <div className="space-y-3">
              <span className="text-xs font-condensed tracking-wider uppercase font-bold text-gray-400 block">
                Frequently Inquired Intel
              </span>
              {FAQS.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#181818] border border-gray-800 overflow-hidden"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-white hover:text-[#F5B82E] transition-colors"
                    >
                      <span>{faq.q}</span>
                      <span className="text-[#F5B82E] font-bold text-lg leading-none ml-2">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-4 pt-0 text-xs text-gray-300 leading-relaxed border-t border-gray-800/60 bg-[#151515]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
