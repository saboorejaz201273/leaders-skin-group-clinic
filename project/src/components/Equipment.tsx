import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShieldCheck, CheckCircle2, Zap, Search, ArrowRight, X, Cpu, Info } from 'lucide-react';
import { Language, EquipmentItem } from '../types';
import { translations } from '../data/translations';
import { EQUIPMENT_LIST } from '../data/clinicData';
import { handleImageError } from '../utils/mediaFallback';

interface EquipmentProps {
  lang: Language;
  onBookClick: (treatmentName?: string) => void;
}

export const Equipment: React.FC<EquipmentProps> = ({ lang, onBookClick }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalItem, setActiveModalItem] = useState<EquipmentItem | null>(null);

  const t = translations[lang].equipment;

  const categories = [
    { key: 'all', label: t.all },
    { key: 'laser', label: t.laser },
    { key: 'tightening', label: t.tightening },
    { key: 'facial', label: t.facial },
    { key: 'microneedling', label: t.microneedling },
    { key: 'body', label: t.body },
  ];

  const filteredItems = EQUIPMENT_LIST.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const searchLower = searchQuery.toLowerCase();
    const nameMatch = lang === 'en' ? item.name.toLowerCase().includes(searchLower) : item.nameAr.includes(searchLower) || item.name.toLowerCase().includes(searchLower);
    const descMatch = lang === 'en' ? item.shortDesc.toLowerCase().includes(searchLower) : item.shortDescAr.includes(searchLower);
    const brandMatch = item.brand.toLowerCase().includes(searchLower);
    return matchesCategory && (nameMatch || descMatch || brandMatch);
  });

  return (
    <section id="equipment" className="py-24 bg-[#07241C] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C9A96E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#185B48]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D3B2E] border border-[#C9A96E]/40 text-[#C9A96E] text-xs uppercase tracking-widest font-semibold mb-4"
          >
            <Cpu className="w-4 h-4 text-[#C9A96E]" />
            <span>{t.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#E5CD9A] mb-4 font-normal"
          >
            {t.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-base sm:text-lg font-light leading-relaxed"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-all duration-300 border ${
                  selectedCategory === cat.key
                    ? 'bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] border-[#C9A96E] font-semibold shadow-lg shadow-[#C9A96E]/20'
                    : 'bg-[#0D3B2E]/60 text-white/80 hover:text-white border-white/10 hover:border-[#C9A96E]/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search device or specs...' : 'ابحث عن جهاز أو تقنية...'}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#0D3B2E]/80 border border-[#C9A96E]/30 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#C9A96E] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group bg-[#0D3B2E]/70 rounded-2xl border border-[#C9A96E]/20 overflow-hidden hover:border-[#C9A96E]/60 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Image & FDA Badge */}
                <div className="relative h-60 overflow-hidden bg-black/40">
                  <img
                    src={item.imageUrl}
                    alt={lang === 'en' ? item.name : item.nameAr}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B2E] via-transparent to-transparent opacity-80" />

                  {/* FDA Badge */}
                  {item.fdaApproved && (
                    <div className="absolute top-3 left-3 bg-[#07241C]/90 backdrop-blur-md text-[#C9A96E] text-[10px] font-semibold px-2.5 py-1 rounded-full border border-[#C9A96E]/40 flex items-center gap-1 shadow-md">
                      <ShieldCheck className="w-3 h-3 text-[#C9A96E]" />
                      <span>{t.fdaApproved}</span>
                    </div>
                  )}

                  {/* Category Tag */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white/80 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
                    {item.category}
                  </div>

                  {/* Brand name */}
                  <div className="absolute bottom-3 left-3 right-3 text-[11px] text-[#C9A96E] font-mono tracking-wide">
                    {item.brand}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-serif text-[#E5CD9A] mb-2 font-medium group-hover:text-white transition-colors">
                    {lang === 'en' ? item.name : item.nameAr}
                  </h3>

                  <p className="text-white/75 text-xs line-clamp-3 mb-4 leading-relaxed font-light">
                    {lang === 'en' ? item.shortDesc : item.shortDescAr}
                  </p>

                  {/* Specifications Badge */}
                  {item.wavelengthSpecs && (
                    <div className="bg-[#07241C] border border-[#C9A96E]/20 rounded-lg p-2.5 mb-4 text-[11px] flex items-center gap-2 text-white/80">
                      <Zap className="w-3.5 h-3.5 text-[#C9A96E] shrink-0" />
                      <span className="font-mono text-[#E5CD9A]">
                        {lang === 'en' ? item.wavelengthSpecs : item.wavelengthSpecsAr}
                      </span>
                    </div>
                  )}

                  {/* Targeted Concerns Highlights */}
                  <div className="space-y-1.5 mb-4">
                    <div className="text-[11px] text-[#C9A96E] font-medium uppercase tracking-wider mb-1">
                      {t.targetedConcerns}:
                    </div>
                    {(lang === 'en' ? item.targetedConcerns : item.targetedConcernsAr).slice(0, 3).map((concern, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-white/80">
                        <CheckCircle2 className="w-3 h-3 text-[#C9A96E] shrink-0" />
                        <span>{concern}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center justify-between gap-3 border-t border-white/10 mt-2">
                <button
                  onClick={() => setActiveModalItem(item)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/15 text-xs font-medium text-white transition-all flex items-center justify-center gap-1.5 border border-white/10"
                >
                  <Info className="w-3.5 h-3.5 text-[#C9A96E]" />
                  <span>{t.viewDetails}</span>
                </button>

                <button
                  onClick={() => onBookClick(lang === 'en' ? item.name : item.nameAr)}
                  className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] text-xs font-semibold hover:shadow-lg hover:shadow-[#C9A96E]/20 transition-all flex items-center gap-1 shrink-0"
                >
                  <span>{t.bookTreatment}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-white/60">
            <p className="text-lg">No equipment found matching your criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 text-xs text-[#C9A96E] underline font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Equipment Detailed Modal */}
      <AnimatePresence>
        {activeModalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#07241C] border border-[#C9A96E]/40 rounded-2xl max-w-2xl w-full text-white overflow-hidden shadow-2xl my-8 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-[#C9A96E] hover:text-[#07241C] transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Header */}
              <div className="relative h-64 bg-black">
                <img
                  src={activeModalItem.imageUrl}
                  alt={lang === 'en' ? activeModalItem.name : activeModalItem.nameAr}
                  className="w-full h-full object-cover opacity-85"
                  onError={handleImageError}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07241C] via-[#07241C]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="text-xs text-[#C9A96E] font-mono mb-1">{activeModalItem.brand}</div>
                  <h3 className="text-2xl font-serif text-[#E5CD9A] font-semibold">
                    {lang === 'en' ? activeModalItem.name : activeModalItem.nameAr}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-2">
                    {lang === 'en' ? 'Clinical Overview' : 'نظرة عامة طبية'}
                  </h4>
                  <p className="text-sm text-white/85 leading-relaxed font-light">
                    {lang === 'en' ? activeModalItem.fullDesc : activeModalItem.fullDescAr}
                  </p>
                </div>

                {/* Specs */}
                {activeModalItem.wavelengthSpecs && (
                  <div className="bg-[#0D3B2E] border border-[#C9A96E]/30 rounded-xl p-4">
                    <div className="text-xs text-[#C9A96E] font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Zap className="w-4 h-4" />
                      <span>{t.keySpecs}</span>
                    </div>
                    <div className="text-sm font-mono text-[#E5CD9A]">
                      {lang === 'en' ? activeModalItem.wavelengthSpecs : activeModalItem.wavelengthSpecsAr}
                    </div>
                  </div>
                )}

                {/* Key Features List */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-3">
                    {t.keyFeatures}
                  </h4>
                  <div className="space-y-2">
                    {(lang === 'en' ? activeModalItem.keyFeatures : activeModalItem.keyFeaturesAr).map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-white/90">
                        <Sparkles className="w-3.5 h-3.5 text-[#C9A96E] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Targeted Skin Concerns */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-3">
                    {t.targetedConcerns}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(lang === 'en' ? activeModalItem.targetedConcerns : activeModalItem.targetedConcernsAr).map((concern, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-[#0D3B2E] border border-white/10 text-xs text-white/90"
                      >
                        {concern}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-[#0D3B2E] border-t border-white/10 flex items-center justify-between gap-4">
                <div className="text-xs text-white/70">
                  <span className="text-[#C9A96E] font-semibold">{t.fdaApproved}</span> • Villa 108 Onaiza
                </div>
                <button
                  onClick={() => {
                    const devName = lang === 'en' ? activeModalItem.name : activeModalItem.nameAr;
                    setActiveModalItem(null);
                    onBookClick(devName);
                  }}
                  className="py-3 px-6 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] text-xs font-semibold tracking-wide uppercase hover:scale-[1.02] transition-transform shadow-lg"
                >
                  {t.bookTreatment}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
