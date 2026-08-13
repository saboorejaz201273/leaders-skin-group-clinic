import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, ExternalLink, Sparkles, Navigation } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { CLINIC_INFO } from '../data/clinicData';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = translations[lang].contact;

  const whatsappMessage = encodeURIComponent(
    lang === 'en'
      ? "Hello Leaders Skin Clinic, I would like to inquire about booking a consultation at Villa 108 Onaiza."
      : "مرحباً عيادة ليدرز للبشرة، أرغب في الاستفسار عن حجز موعد استشارة في فيلا 108 عنيزة."
  );

  return (
    <section id="contact" className="py-24 relative bg-[#F8F7F4] dark:bg-[#0A120E] text-[#111111] dark:text-[#F0ECE1] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D3B2E]/10 dark:bg-[#0D3B2E]/50 border border-[#C9A96E]/30 text-[#0D3B2E] dark:text-[#E5CD9A] text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
            <span>{t.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight mb-6 text-[#0D3B2E] dark:text-white"
          >
            {t.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 dark:text-gray-300 font-light leading-relaxed"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Contact Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Cards */}
          <div className="space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>{t.statusOpen}</span>
            </div>

            {/* Address Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 shadow-md flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-[#0D3B2E] text-[#C9A96E] flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-lg mb-1 text-[#0D3B2E] dark:text-white">
                  {t.addressTitle}
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed mb-3">
                  {lang === 'en' ? CLINIC_INFO.address : CLINIC_INFO.addressAr}
                </p>
                <a
                  href={`https://maps.google.com/?q=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A96E] hover:underline"
                >
                  <span>{t.getDirections}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Phone & Call */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 shadow-md flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-[#0D3B2E] text-[#C9A96E] flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif-luxury font-bold text-lg mb-1 text-[#0D3B2E] dark:text-white">
                  {t.phoneTitle}
                </h4>
                <p className="text-sm font-bold text-[#0D3B2E] dark:text-[#E5CD9A] mb-3">
                  {CLINIC_INFO.phone}
                </p>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D3B2E] text-white text-xs font-bold uppercase hover:bg-[#185B48] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C9A96E]" />
                  <span>{t.callUs}</span>
                </a>
              </div>
            </div>

            {/* WhatsApp Concierge */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0D3B2E] to-[#07241C] text-white border border-[#C9A96E]/40 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-emerald-600 text-white flex-shrink-0">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-lg mb-1 text-[#E5CD9A]">
                  {t.whatsappTitle}
                </h4>
                <p className="text-xs text-white/80 font-light mb-4">
                  Instant Qatari reception response within 15 minutes for scheduling, prices, and queries.
                </p>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappPhone}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.chatWhatsapp}</span>
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 shadow-md flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-[#0D3B2E] text-[#C9A96E] flex-shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-lg mb-1 text-[#0D3B2E] dark:text-white">
                  {t.hoursTitle}
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-light">
                  {lang === 'en' ? CLINIC_INFO.hours : CLINIC_INFO.hoursAr}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Google Map */}
          <div className="h-[520px] rounded-3xl overflow-hidden border border-[#C9A96E]/40 shadow-2xl relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.377317075677!2d51.5273!3d25.3408!2m3!1f0!0f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c48f21e5b4b1%3A0x889218d6e32d1847!2sOnaiza%2C%20Doha%2C%20Qatar!5e0!3m2!1sen!2sqa!4v1700000000000!5m2!1sen!2sqa"
              className="w-full h-full border-0 filter grayscale-[20%] contrast-[1.05]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Leaders Clinic Google Maps Location"
            />

            <div className="absolute top-4 left-4 p-4 rounded-2xl bg-[#07241C]/90 backdrop-blur-md border border-[#C9A96E]/40 text-white text-xs max-w-xs shadow-xl">
              <div className="flex items-center gap-2 mb-1 text-[#E5CD9A] font-bold">
                <Navigation className="w-4 h-4 text-[#C9A96E]" />
                <span>Villa 108 Onaiza</span>
              </div>
              <p className="text-[11px] text-white/80 font-light">
                Al Mabahej Street, Zone 826, Doha Qatar. Complimentary shaded valet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
