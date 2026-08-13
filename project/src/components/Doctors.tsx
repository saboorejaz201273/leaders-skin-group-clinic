import React from 'react';
import { motion } from 'motion/react';
import { Award, GraduationCap, Languages, Calendar, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { DOCTORS } from '../data/clinicData';
import { handleImageError } from '../utils/mediaFallback';

interface DoctorsProps {
  lang: Language;
  onBookDoctor: (doctorName: string) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ lang, onBookDoctor }) => {
  const t = translations[lang].doctors;

  return (
    <section id="doctors" className="py-24 relative bg-[#F8F7F4] dark:bg-[#0A120E] text-[#111111] dark:text-[#F0ECE1] overflow-hidden transition-colors duration-500">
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
            className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight mb-6"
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

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.map((doctor, idx) => {
            const name = lang === 'en' ? doctor.name : doctor.nameAr;
            const title = lang === 'en' ? doctor.title : doctor.titleAr;
            const specialty = lang === 'en' ? doctor.specialty : doctor.specialtyAr;
            const experience = lang === 'en' ? doctor.experience : doctor.experienceAr;
            const bio = lang === 'en' ? doctor.bio : doctor.bioAr;
            const qualifications = lang === 'en' ? doctor.qualifications : doctor.qualificationsAr;

            return (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group rounded-3xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 overflow-hidden shadow-lg hover:border-[#C9A96E] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-2"
              >
                {/* Photo Header */}
                <div className="relative h-72 overflow-hidden bg-[#0D3B2E]">
                  <img
                    src={doctor.imageUrl}
                    alt={name}
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A15] via-transparent to-transparent" />

                  <span className="absolute top-4 left-4 bg-[#0D3B2E]/90 text-[#E5CD9A] text-[10px] font-bold uppercase px-3 py-1 rounded-full border border-[#C9A96E]/40 backdrop-blur-md">
                    {experience}
                  </span>
                </div>

                {/* Doctor Body Info */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-luxury font-bold text-xl text-[#0D3B2E] dark:text-white mb-1">
                      {name}
                    </h3>

                    <p className="text-xs font-semibold text-[#C9A96E] mb-3">
                      {title}
                    </p>

                    <p className="text-xs text-gray-600 dark:text-gray-400 font-light leading-relaxed mb-4 line-clamp-3">
                      {bio}
                    </p>

                    {/* Qualifications */}
                    <div className="space-y-1.5 mb-6 pt-3 border-t border-gray-100 dark:border-white/10 text-[11px] text-gray-700 dark:text-gray-300">
                      {qualifications.slice(0, 2).map((q, qIdx) => (
                        <div key={qIdx} className="flex items-start gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5 text-[#C9A96E] flex-shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Languages & CTA */}
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400 mb-4">
                      <Languages className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{doctor.languages.join(' • ')}</span>
                    </div>

                    <button
                      onClick={() => onBookDoctor(name)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{t.bookConsultation}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
