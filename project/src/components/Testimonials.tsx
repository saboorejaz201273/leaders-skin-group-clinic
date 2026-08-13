import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Sparkles, ChevronLeft, ChevronRight, CheckCircle, Quote } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { REVIEWS, CLINIC_INFO } from '../data/clinicData';

interface TestimonialsProps {
  lang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const t = translations[lang].reviews;

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[currentIndex];

  return (
    <section id="reviews" className="py-24 relative bg-[#07241C] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D3B2E] border border-[#C9A96E]/40 text-[#E5CD9A] text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
            <span>{t.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight mb-6"
          >
            {t.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-white/80 font-light leading-relaxed"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Google Score Summary Banner */}
        <div className="max-w-xl mx-auto mb-14 p-6 rounded-3xl bg-[#0D3B2E] border border-[#C9A96E]/40 flex items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-[#C9A96E]/30">
              <span className="font-serif-luxury font-bold text-3xl text-[#E5CD9A]">
                {CLINIC_INFO.googleRating}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#C9A96E] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />
                ))}
              </div>
              <span className="font-bold text-sm block text-white">{t.overallRating}</span>
              <span className="text-xs text-white/70 font-light">{t.basedOn}</span>
            </div>
          </div>

          <span className="bg-[#C9A96E] text-[#07241C] text-[10px] font-bold uppercase px-3 py-1.5 rounded-full shadow-md">
            Google Verified
          </span>
        </div>

        {/* Testimonials Carousel Deck */}
        <div className="max-w-4xl mx-auto relative">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0D3B2E]/80 backdrop-blur-xl border border-[#C9A96E]/30 shadow-2xl relative">
            <Quote className="w-16 h-16 text-[#C9A96E]/20 absolute top-8 right-8 pointer-events-none" />

            <div className="flex items-center gap-1 text-[#C9A96E] mb-6">
              {[...Array(currentReview.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C9A96E] text-[#C9A96E]" />
              ))}
            </div>

            <p className="font-serif-luxury text-lg sm:text-2xl font-light italic leading-relaxed text-white/95 mb-8">
              "{lang === 'en' ? currentReview.comment : currentReview.commentAr}"
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#C9A96E] text-[#07241C] font-serif-luxury font-bold text-xl flex items-center justify-center shadow-md">
                  {currentReview.author[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-base text-white">{currentReview.author}</h4>
                    {currentReview.verified && (
                      <CheckCircle className="w-4 h-4 text-emerald-400" title="Verified Patient" />
                    )}
                  </div>
                  <span className="text-xs text-white/60 font-light">{currentReview.date}</span>
                </div>
              </div>

              {currentReview.treatmentTaken && (
                <span className="text-xs bg-white/10 text-[#E5CD9A] px-3 py-1 rounded-full border border-white/10">
                  {currentReview.treatmentTaken}
                </span>
              )}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevReview}
              className="p-3 rounded-full bg-white/10 hover:bg-[#C9A96E] hover:text-[#07241C] text-white border border-white/20 transition-all shadow-md"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>

            <span className="text-xs font-semibold text-[#E5CD9A]">
              {currentIndex + 1} / {REVIEWS.length}
            </span>

            <button
              onClick={nextReview}
              className="p-3 rounded-full bg-white/10 hover:bg-[#C9A96E] hover:text-[#07241C] text-white border border-white/20 transition-all shadow-md"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
