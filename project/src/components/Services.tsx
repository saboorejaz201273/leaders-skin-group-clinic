import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Clock, ShieldCheck, ChevronRight, X, Calendar, CheckCircle, ArrowRight } from 'lucide-react';
import { Language, Treatment } from '../types';
import { translations } from '../data/translations';
import { TREATMENTS } from '../data/clinicData';
import { handleImageError } from '../utils/mediaFallback';

interface ServicesProps {
  lang: Language;
  onSelectTreatmentForBooking: (treatmentName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ lang, onSelectTreatmentForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalTreatment, setActiveModalTreatment] = useState<Treatment | null>(null);

  const t = translations[lang].services;

  const categories = [
    { id: 'all', label: t.all },
    { id: 'laser', label: t.laser },
    { id: 'facial', label: t.facial },
    { id: 'injectable', label: t.injectable },
    { id: 'dermatology', label: t.dermatology },
  ];

  const filteredTreatments = selectedCategory === 'all'
    ? TREATMENTS
    : TREATMENTS.filter(item => item.category === selectedCategory);

  return (
    <section id="services" className="py-24 relative bg-[#07241C] text-white overflow-hidden">
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#C9A96E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#0D3B2E] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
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

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] shadow-lg shadow-[#C9A96E]/20 scale-105'
                  : 'bg-white/10 hover:bg-white/20 text-white/90 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreatments.map((treatment, idx) => {
            const title = lang === 'en' ? treatment.title : treatment.titleAr;
            const desc = lang === 'en' ? treatment.shortDesc : treatment.shortDescAr;
            const duration = lang === 'en' ? treatment.duration : treatment.durationAr;
            const downtime = lang === 'en' ? treatment.downtime : treatment.downtimeAr;

            return (
              <motion.div
                key={treatment.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group relative rounded-3xl bg-[#0D3B2E]/70 backdrop-blur-md border border-[#C9A96E]/30 overflow-hidden shadow-xl flex flex-col hover:border-[#C9A96E] hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image Header */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={treatment.imageUrl}
                    alt={title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B2E] via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    {treatment.popular && (
                      <span className="bg-[#C9A96E] text-[#07241C] text-[10px] font-bold uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {t.popularTag}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-luxury font-bold text-xl text-white mb-2 group-hover:text-[#E5CD9A] transition-colors">
                      {title}
                    </h3>

                    <p className="text-xs text-white/80 font-light leading-relaxed mb-6 line-clamp-3">
                      {desc}
                    </p>

                    {/* Specs Pills */}
                    <div className="flex flex-wrap gap-3 mb-6 text-[11px] text-[#E5CD9A]">
                      <div className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                        <Clock className="w-3.5 h-3.5 text-[#C9A96E]" />
                        <span>{duration}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C9A96E]" />
                        <span>{downtime}</span>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <button
                      onClick={() => setActiveModalTreatment(treatment)}
                      className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-white border border-white/20 transition-all flex items-center justify-center gap-1"
                    >
                      <span>{t.viewDetails}</span>
                      <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </button>

                    <button
                      onClick={() => onSelectTreatmentForBooking(title)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] text-xs font-bold uppercase shadow-md hover:scale-105 transition-all"
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal Drawer */}
      <AnimatePresence>
        {activeModalTreatment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#07241C] border border-[#C9A96E]/50 rounded-3xl p-6 sm:p-8 text-white shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalTreatment(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Content */}
              <div className="flex flex-col gap-6">
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <img
                    src={activeModalTreatment.imageUrl}
                    alt={activeModalTreatment.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07241C] via-transparent to-transparent" />
                </div>

                <div>
                  <span className="text-xs uppercase font-bold text-[#C9A96E] tracking-widest block mb-1">
                    {activeModalTreatment.category} Protocol
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-4">
                    {lang === 'en' ? activeModalTreatment.title : activeModalTreatment.titleAr}
                  </h3>

                  <p className="text-sm sm:text-base text-white/90 font-light leading-relaxed mb-6">
                    {lang === 'en' ? activeModalTreatment.fullDesc : activeModalTreatment.fullDescAr}
                  </p>

                  <h4 className="font-serif-luxury text-lg font-bold text-[#E5CD9A] mb-3">
                    {t.benefitsLabel}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {(lang === 'en' ? activeModalTreatment.benefits : activeModalTreatment.benefitsAr).map((b, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                        <CheckCircle className="w-4 h-4 text-[#C9A96E] flex-shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#0D3B2E] border border-[#C9A96E]/30">
                    <div className="flex items-center gap-6 text-xs sm:text-sm">
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase">{t.durationLabel}</span>
                        <span className="font-bold text-[#E5CD9A]">
                          {lang === 'en' ? activeModalTreatment.duration : activeModalTreatment.durationAr}
                        </span>
                      </div>
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase">{t.downtimeLabel}</span>
                        <span className="font-bold text-[#E5CD9A]">
                          {lang === 'en' ? activeModalTreatment.downtime : activeModalTreatment.downtimeAr}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const title = lang === 'en' ? activeModalTreatment.title : activeModalTreatment.titleAr;
                        setActiveModalTreatment(null);
                        onSelectTreatmentForBooking(title);
                      }}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:scale-105 transition-transform"
                    >
                      <span>{t.bookThis}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
