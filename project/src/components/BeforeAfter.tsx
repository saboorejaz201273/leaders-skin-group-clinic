import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, MoveHorizontal, CheckCircle2 } from 'lucide-react';
import { Language, BeforeAfterPair } from '../types';
import { translations } from '../data/translations';
import { BEFORE_AFTER_PAIRS } from '../data/clinicData';
import { handleImageError } from '../utils/mediaFallback';

interface BeforeAfterProps {
  lang: Language;
}

export const BeforeAfter: React.FC<BeforeAfterProps> = ({ lang }) => {
  const [activePairIndex, setActivePairIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const t = translations[lang].beforeAfter;
  const currentPair: BeforeAfterPair = BEFORE_AFTER_PAIRS[activePairIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  return (
    <section id="before-after" className="py-24 relative bg-[#0D3B2E] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#07241C] border border-[#C9A96E]/40 text-[#E5CD9A] text-xs font-semibold tracking-wider uppercase mb-4"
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

        {/* Treatment Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {BEFORE_AFTER_PAIRS.map((pair, idx) => {
            const name = lang === 'en' ? pair.treatmentName : pair.treatmentNameAr;
            return (
              <button
                key={pair.id}
                onClick={() => {
                  setActivePairIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  activePairIndex === idx
                    ? 'bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] font-bold shadow-lg scale-105'
                    : 'bg-white/10 hover:bg-white/20 text-white/80 border border-white/10'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Container */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#07241C] border border-[#C9A96E]/40 p-6 sm:p-8 shadow-2xl">
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onClick={(e) => handleMove(e.clientX)}
            className="relative h-[350px] sm:h-[480px] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10 shadow-inner"
          >
            {/* After Image (Background) */}
            <img
              src={currentPair.afterImage}
              alt="After Treatment"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={handleImageError}
            />
            <span className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-[#E5CD9A] text-xs font-bold uppercase px-3.5 py-1.5 rounded-full border border-[#C9A96E]/40 z-10">
              {t.afterLabel}
            </span>

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentPair.beforeImage}
                alt="Before Treatment"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
              <span className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-bold uppercase px-3.5 py-1.5 rounded-full border border-white/20 z-10">
                {t.beforeLabel}
              </span>
            </div>

            {/* Split Handle Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-[#C9A96E] via-white to-[#C9A96E] shadow-[0_0_15px_#C9A96E] pointer-events-none z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#07241C] border-2 border-[#C9A96E] flex items-center justify-center text-[#C9A96E] shadow-xl">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Slider Instruction & Details */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-white/90 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-[#E5CD9A]">
              <MoveHorizontal className="w-4 h-4 text-[#C9A96E]" />
              <span className="font-light">{t.dragInstruction}</span>
            </div>

            <div className="flex items-center gap-6 text-xs">
              <div>
                <span className="text-white/60 uppercase block text-[10px]">{t.sessions}</span>
                <span className="font-bold text-[#E5CD9A]">{currentPair.sessionsCount} Sessions</span>
              </div>
              <div>
                <span className="text-white/60 uppercase block text-[10px]">{t.timeframe}</span>
                <span className="font-bold text-[#E5CD9A]">
                  {lang === 'en' ? currentPair.timeframe : currentPair.timeframeAr}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-white/80 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C9A96E] flex-shrink-0 mt-0.5" />
            <span>{lang === 'en' ? currentPair.notes : currentPair.notesAr}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
