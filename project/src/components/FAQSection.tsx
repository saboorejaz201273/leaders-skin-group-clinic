import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChevronDown, Search } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { FAQS } from '../data/clinicData';

interface FAQSectionProps {
  lang: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ lang }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const t = translations[lang].faq;

  const categories = [
    { id: 'all', label: t.all },
    { id: 'general', label: t.general },
    { id: 'treatments', label: t.treatments },
    { id: 'booking', label: t.booking },
    { id: 'aftercare', label: t.aftercare },
  ];

  const filteredFaqs = FAQS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const q = lang === 'en' ? item.question : item.questionAr;
    const a = lang === 'en' ? item.answer : item.answerAr;
    const matchesSearch = q.toLowerCase().includes(searchTerm.toLowerCase()) || a.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-24 relative bg-[#07241C] text-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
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
            className="text-base sm:text-lg text-white/80 font-light leading-relaxed mb-8"
          >
            {t.subtitle}
          </motion.p>

          {/* Search Box */}
          <div className="relative max-w-lg mx-auto">
            <Search className="w-5 h-5 text-[#C9A96E] absolute top-1/2 -translate-y-1/2 left-4 rtl:left-auto rtl:right-4 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-12 pr-4 rtl:pl-4 rtl:pr-12 py-3.5 rounded-full bg-[#0D3B2E] border border-[#C9A96E]/40 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#C9A96E] transition-colors shadow-lg"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] font-bold'
                  : 'bg-white/10 hover:bg-white/20 text-white/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            const question = lang === 'en' ? faq.question : faq.questionAr;
            const answer = lang === 'en' ? faq.answer : faq.answerAr;

            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-[#0D3B2E]/70 border border-[#C9A96E]/30 overflow-hidden shadow-md transition-all"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full p-6 text-left rtl:text-right flex items-center justify-between gap-4 font-serif-luxury font-bold text-base sm:text-lg text-white hover:text-[#E5CD9A] transition-colors"
                >
                  <span>{question}</span>
                  <ChevronDown className={`w-5 h-5 text-[#C9A96E] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6 text-xs sm:text-sm text-white/85 font-light leading-relaxed border-t border-white/10 pt-4"
                    >
                      {answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
