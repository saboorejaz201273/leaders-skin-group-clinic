import React, { useState, useEffect } from 'react';
import { MessageSquare, Calendar, ArrowUp } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types';

interface FloatingQuickActionsProps {
  lang: Language;
  onBookClick: () => void;
}

export const FloatingQuickActions: React.FC<FloatingQuickActionsProps> = ({ lang, onBookClick }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappMessage = encodeURIComponent(
    lang === 'en'
      ? "Hello Leaders Skin Clinic, I would like to inquire about booking a consultation at Villa 108 Onaiza."
      : "مرحباً عيادة ليدرز للبشرة، أرغب في الاستفسار عن حجز موعد استشارة في فيلا 108 عنيزة."
  );

  return (
    <div className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-40 flex flex-col items-end rtl:items-start gap-3">
      {/* Back To Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="p-3.5 rounded-full bg-[#0D3B2E] text-[#E5CD9A] border border-[#C9A96E]/40 shadow-2xl hover:bg-[#C9A96E] hover:text-[#07241C] transition-all hover:scale-110"
          title="Back to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Book CTA */}
      <button
        onClick={onBookClick}
        className="px-5 py-3.5 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] font-bold text-xs uppercase tracking-wider shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-white/20"
      >
        <Calendar className="w-4 h-4" />
        <span className="hidden sm:inline">
          {lang === 'en' ? 'Book Appointment' : 'احجز موعدك'}
        </span>
      </button>

      {/* WhatsApp Floating Chat */}
      <a
        href={`https://wa.me/${CLINIC_INFO.whatsappPhone}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group p-4 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-600 transition-all hover:scale-110 flex items-center justify-center"
        title="WhatsApp Concierge"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white animate-pulse" />
        <MessageSquare className="w-6 h-6" />
        <span className="absolute right-16 rtl:right-auto rtl:left-16 bg-[#07241C] text-white text-xs font-medium px-3 py-1.5 rounded-xl border border-[#C9A96E]/40 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none">
          {lang === 'en' ? 'Chat on WhatsApp' : 'تحدث عبر الواتساب'}
        </span>
      </a>
    </div>
  );
};
