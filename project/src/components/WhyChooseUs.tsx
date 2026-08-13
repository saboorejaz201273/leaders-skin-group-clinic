import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Home, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { WHY_CHOOSE_US } from '../data/clinicData';

interface WhyChooseUsProps {
  lang: Language;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ lang }) => {
  const t = translations[lang].whyUs;

  const iconMap: Record<string, React.ReactNode> = {
    Award: <Award className="w-8 h-8 text-[#C9A96E]" />,
    ShieldCheck: <ShieldCheck className="w-8 h-8 text-[#C9A96E]" />,
    Home: <Home className="w-8 h-8 text-[#C9A96E]" />,
    Sparkles: <Sparkles className="w-8 h-8 text-[#C9A96E]" />,
  };

  return (
    <section id="why-us" className="py-24 relative bg-[#F8F7F4] dark:bg-[#0A120E] text-[#111111] dark:text-[#F0ECE1] overflow-hidden transition-colors duration-500">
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

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => {
            const title = lang === 'en' ? item.title : item.titleAr;
            const desc = lang === 'en' ? item.desc : item.descAr;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative p-8 rounded-3xl bg-white dark:bg-[#0F1A15] border border-[#C9A96E]/30 shadow-lg hover:border-[#C9A96E] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-2"
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#0D3B2E]/10 dark:bg-[#0D3B2E] flex items-center justify-center mb-6 border border-[#C9A96E]/20 group-hover:scale-110 transition-transform">
                    {iconMap[item.iconName]}
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A96E] block mb-2">
                    {item.highlight}
                  </span>

                  <h3 className="font-serif-luxury font-bold text-xl mb-3 text-[#0D3B2E] dark:text-white group-hover:text-[#C9A96E] transition-colors">
                    {title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                    {desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#0D3B2E] dark:text-[#E5CD9A]">
                  <span>Gold Standard Safety</span>
                  <span className="w-2 h-2 rounded-full bg-[#C9A96E]" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
