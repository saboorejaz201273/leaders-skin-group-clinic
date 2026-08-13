import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Check, ArrowRight, RotateCcw, Calendar } from 'lucide-react';
import { Language, SkinQuizAnswers } from '../types';
import { translations } from '../data/translations';

interface SkinQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onBookTreatment: (treatmentName: string) => void;
}

export const SkinQuizModal: React.FC<SkinQuizModalProps> = ({
  isOpen,
  onClose,
  lang,
  onBookTreatment,
}) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<SkinQuizAnswers>({
    concern: '',
    targetArea: '',
    ageGroup: '',
    skinType: 'normal',
  });

  const t = translations[lang].quiz;

  if (!isOpen) return null;

  const handleSelectConcern = (val: string) => {
    setAnswers({ ...answers, concern: val });
    setStep(2);
  };

  const handleSelectArea = (val: string) => {
    setAnswers({ ...answers, targetArea: val });
    setStep(3);
  };

  const handleSelectAge = (val: string) => {
    setAnswers({ ...answers, ageGroup: val });
    setStep(4); // Show Results
  };

  // Logic to determine recommended treatment package
  const getRecommendation = () => {
    if (answers.concern === 'pigmentation') {
      return {
        title: lang === 'en' ? 'Q-Switched Laser & HydraFacial Protocol' : 'بروتوكول الكيو سويتش والهيدرافيسيال للتصبغات',
        desc: lang === 'en' ? 'Customized multi-session therapy targeting deep hormonal melasma and sun damage with zero downtime.' : 'علاج متقدم للكلف والتصبغات العميقة بمزيج الليزر والسيرومات.',
        features: ['4x Q-Switched Laser Sessions', '2x HydraFacial MD® Boosters', 'Complimentary Dermoscopy Assessment'],
      };
    } else if (answers.concern === 'acne') {
      return {
        title: lang === 'en' ? 'Secret™ RF & Medical Acne Revision' : 'بروتوكولSecret RF لندبات وآثار الأكنة',
        desc: lang === 'en' ? 'Combines fractional micro-needling with clinical peeling to clear breakouts and smooth scars.' : 'جمع الفراكشنال آر إف مع تقشير الأحماض لعلاج حب الشباب وآثاره.',
        features: ['3x Secret RF Microneedling', 'Salicylic Medical Peel', 'Home Post-Care Kit'],
      };
    } else if (answers.concern === 'hair') {
      return {
        title: lang === 'en' ? 'GentleMax Pro™ Permanent Laser Package' : 'باقة جينتل ماكس برو المعتمدة لإزالة الشعر',
        desc: lang === 'en' ? 'Painless dual-wavelength laser hair reduction with patented DCD cooling.' : 'إزالة الشعر بدون ألم وبأعلى درجات الخصوصية والتبريد.',
        features: ['6x Full Body / Area Sessions', 'Free Touch-Up Session', 'Cooling Gel Application'],
      };
    } else if (answers.concern === 'aging') {
      return {
        title: lang === 'en' ? 'Ultraformer III® HIFU & Botox Lift' : 'باقة الهيفو للشد والبوتوكس للشباب',
        desc: lang === 'en' ? 'Non-surgical SMAS facial lifting paired with expression line relaxing.' : 'شد طبقات العضلات العميقة بالالتراساوند وإخفاء تجاعيد الجبهة.',
        features: ['Ultraformer III HIFU Full Face', 'Allergan Botox® Area Therapy', 'Swiss Exosome Infusion'],
      };
    } else {
      return {
        title: lang === 'en' ? 'Qatari Royalty 24K Gold Glass Skin Facial' : 'جلسة النضارة الزجاجية والذهب عيار 24',
        desc: lang === 'en' ? 'Signature red-carpet glow treatment for intense hydration and mirror-like radiance.' : 'الجلسة الأكثر طلباً لإعادة النضارة الفورية والترطيب العميق.',
        features: ['HydraFacial MD® Vortex Extraction', '24k Gold Leaf Mesh Infusion', 'Hyperbaric Oxygen Therapy'],
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-[#07241C] border border-[#C9A96E]/50 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D3B2E] border border-[#C9A96E]/30 text-[#E5CD9A] text-xs font-semibold uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
            <span>{t.badge}</span>
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-2">
            {t.title}
          </h3>
          <p className="text-xs sm:text-sm text-white/70 font-light max-w-md mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Quiz Steps */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h4 className="font-serif-luxury text-lg font-bold text-[#E5CD9A] text-center mb-2">
                {t.step1}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'pigmentation', label: t.concerns.pigmentation },
                  { key: 'acne', label: t.concerns.acne },
                  { key: 'aging', label: t.concerns.aging },
                  { key: 'hair', label: t.concerns.hair },
                  { key: 'dullness', label: t.concerns.dullness },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleSelectConcern(item.key)}
                    className="p-4 rounded-2xl bg-[#0D3B2E] hover:bg-[#185B48] border border-[#C9A96E]/30 hover:border-[#C9A96E] text-left rtl:text-right font-medium text-sm transition-all flex items-center justify-between group"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h4 className="font-serif-luxury text-lg font-bold text-[#E5CD9A] text-center mb-2">
                {t.step2}
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: 'face', label: t.areas.face },
                  { key: 'neck', label: t.areas.neck },
                  { key: 'body', label: t.areas.body },
                  { key: 'scalp', label: t.areas.scalp },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleSelectArea(item.key)}
                    className="p-4 rounded-2xl bg-[#0D3B2E] hover:bg-[#185B48] border border-[#C9A96E]/30 hover:border-[#C9A96E] text-center font-medium text-sm transition-all"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h4 className="font-serif-luxury text-lg font-bold text-[#E5CD9A] text-center mb-2">
                {t.step3}
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: 'u25', label: t.ages.u25 },
                  { key: 'a25_35', label: t.ages.a25_35 },
                  { key: 'a36_50', label: t.ages.a36_50 },
                  { key: 'a50plus', label: t.ages.a50plus },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleSelectAge(item.key)}
                    className="p-4 rounded-2xl bg-[#0D3B2E] hover:bg-[#185B48] border border-[#C9A96E]/30 hover:border-[#C9A96E] text-center font-medium text-sm transition-all"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-6"
            >
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0D3B2E] to-[#07241C] border border-[#C9A96E] shadow-2xl">
                <span className="text-xs uppercase font-bold text-[#C9A96E] tracking-widest block mb-2">
                  {t.resultTitle}
                </span>

                <h4 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                  {recommendation.title}
                </h4>

                <p className="text-xs sm:text-sm text-white/85 font-light mb-6">
                  {recommendation.desc}
                </p>

                <div className="space-y-2 mb-6">
                  {recommendation.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#E5CD9A]">
                      <Check className="w-4 h-4 text-[#C9A96E]" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      onClose();
                      onBookTreatment(recommendation.title);
                    }}
                    className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-105 transition-transform"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.bookRecommended}</span>
                  </button>

                  <button
                    onClick={() => setStep(1)}
                    className="p-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.restart}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
