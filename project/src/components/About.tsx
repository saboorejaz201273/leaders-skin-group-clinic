import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, HeartHandshake, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { CLINIC_INFO } from '../data/clinicData';
import { handleImageError } from '../utils/mediaFallback';

interface AboutProps {
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const t = translations[lang].about;

  const milestones = [
    { year: "2010", title: "Establishment in Doha", titleAr: "التأسيس في الدوحة", desc: "Founded with a vision for elite Qatari dermatological care.", descAr: "تأسيس المركز برؤية تقديم رعاية جلدية وتجميلية رفيعة المستوى." },
    { year: "2016", title: "GentleMax Pro Expansion", titleAr: "اعتماد أحدث تقنيات الليزر", desc: "Pioneered dual-wavelength Candela GentleMax Pro laser suite in Onaiza.", descAr: "تطوير أجنحة الليزر وتأمين أحدث أجهزة كانديلا الألمانية والـ Nd:YAG." },
    { year: "2021", title: "VIP Villa 108 Upgrade", titleAr: "الانتقال إلى فيلا 108 الفاخرة", desc: "Unveiled private VIP consultation suites, shaded valet, and regenerative therapy wing.", descAr: "افتتاح أجنحة كبار الشخصيات والخصوصية التامة في منطقة عنيزة 66." },
    { year: "2026", title: "4.3★ Rating Benchmark", titleAr: "التميز والريادة بالدوحة", desc: "Over 47+ verified patient reviews and 10,000+ satisfied clients across Qatar.", descAr: "أكثر من 47 مراجعة موثقة على جوجل و10,000 عميل يثق بمركزنا." }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#F8F7F4] dark:bg-[#0A120E] text-[#111111] dark:text-[#F0ECE1] transition-colors duration-500 overflow-hidden">
      {/* Background Subtle Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A96E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0D3B2E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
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
            className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight mb-6 leading-tight"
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
            {t.p1}
          </motion.p>
        </div>

        {/* Split Image & Narrative Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Column: Image Stack */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C9A96E]/30 aspect-[4/3]">
              <img
                src="/src/assets/images/doctor_consultation_1786040791078.jpg"
                alt="Doctor Consultation at Leaders Clinic"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/70 backdrop-blur-md border border-[#C9A96E]/40 text-white flex items-center justify-between">
                <div>
                  <h4 className="font-serif-luxury text-lg font-bold text-[#E5CD9A]">Villa 108 Onaiza Sanctuary</h4>
                  <p className="text-xs text-white/80 font-light flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A96E]" />
                    {CLINIC_INFO.address}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold bg-[#C9A96E] text-[#07241C] px-2.5 py-1 rounded-full uppercase">
                    Qatari Hospitality
                  </span>
                </div>
              </div>
            </div>

            {/* Overlapping Badge */}
            <div className="absolute -bottom-8 -right-6 hidden sm:flex items-center gap-4 p-5 rounded-2xl bg-[#0D3B2E] text-white shadow-2xl border border-[#C9A96E]/50 max-w-xs">
              <Award className="w-10 h-10 text-[#C9A96E] flex-shrink-0" />
              <div>
                <span className="font-bold text-sm block text-[#E5CD9A]">Ministry of Public Health</span>
                <span className="text-xs text-white/80 font-light">Licensed & Certified Facility in Qatar</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mission & Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <p className="text-base text-gray-700 dark:text-gray-300 font-light leading-relaxed">
              {t.p2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {/* Mission Box */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 shadow-sm hover:border-[#C9A96E] transition-all">
                <ShieldCheck className="w-8 h-8 text-[#C9A96E] mb-3" />
                <h3 className="font-serif-luxury font-bold text-lg mb-2 text-[#0D3B2E] dark:text-[#E5CD9A]">
                  {t.missionTitle}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                  {t.missionDesc}
                </p>
              </div>

              {/* Vision Box */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 shadow-sm hover:border-[#C9A96E] transition-all">
                <HeartHandshake className="w-8 h-8 text-[#C9A96E] mb-3" />
                <h3 className="font-serif-luxury font-bold text-lg mb-2 text-[#0D3B2E] dark:text-[#E5CD9A]">
                  {t.visionTitle}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                  {t.visionDesc}
                </p>
              </div>
            </div>

            {/* Core Values List */}
            <div className="mt-4 p-6 rounded-2xl bg-[#0D3B2E] text-white border border-[#C9A96E]/40">
              <h4 className="font-serif-luxury font-bold text-lg mb-3 text-[#E5CD9A]">
                {t.valuesTitle}
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-medium">
                {t.valuesList.map((val, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A96E]" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clinic Milestones Timeline */}
        <div className="mt-16 pt-12 border-t border-[#C9A96E]/20">
          <h3 className="font-serif-luxury text-2xl font-bold text-center mb-10 text-[#0D3B2E] dark:text-[#E5CD9A]">
            {lang === 'en' ? 'Clinic Evolution & Milestones' : 'محطات التطور والتاريخ'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 shadow-md relative hover:-translate-y-1 transition-all"
              >
                <span className="font-serif-luxury font-bold text-3xl text-[#C9A96E] block mb-2">
                  {m.year}
                </span>
                <h4 className="font-bold text-sm mb-2 text-[#0D3B2E] dark:text-white">
                  {lang === 'en' ? m.title : m.titleAr}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                  {lang === 'en' ? m.desc : m.descAr}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
