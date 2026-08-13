import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, VolumeX, Sparkles, X, MapPin } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { CLINIC_TOUR_VIDEO_URL, CLINIC_INFO } from '../data/clinicData';

interface ClinicTourVideoProps {
  lang: Language;
}

export const ClinicTourVideo: React.FC<ClinicTourVideoProps> = ({ lang }) => {
  const [isPlayingModal, setIsPlayingModal] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const t = translations[lang].tour;

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="py-24 relative bg-[#07241C] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            className="text-base sm:text-lg text-white/80 font-light leading-relaxed"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Video Card Container */}
        <div className="relative rounded-3xl overflow-hidden border border-[#C9A96E]/40 shadow-2xl aspect-[16/9] max-w-5xl mx-auto group">
          {!videoFailed ? (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              poster="/src/assets/images/clinic_hero_poster_1786040758502.jpg"
              className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-1000"
              onError={() => setVideoFailed(true)}
            >
              <source src={CLINIC_TOUR_VIDEO_URL} type="video/mp4" />
            </video>
          ) : (
            <img
              src="/src/assets/images/clinic_hero_poster_1786040758502.jpg"
              alt="Clinic Tour"
              className="w-full h-full object-cover filter brightness-90"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

          {/* Controls Overlay */}
          <div className="absolute inset-0 p-8 flex flex-col justify-between items-center z-10">
            <div className="w-full flex justify-between items-center">
              <span className="inline-flex items-center gap-1.5 text-xs text-white/90 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                <MapPin className="w-3.5 h-3.5 text-[#C9A96E]" />
                {CLINIC_INFO.address}
              </span>

              <button
                onClick={toggleMute}
                className="p-3 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white border border-white/20 transition-all"
                title={isMuted ? t.unmute : t.mute}
              >
                {isMuted ? <VolumeX className="w-5 h-5 text-[#C9A96E]" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
              </button>
            </div>

            {/* Play Glass Button */}
            <button
              onClick={() => setIsPlayingModal(true)}
              className="group/btn relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/20 hover:bg-[#C9A96E] backdrop-blur-md border-2 border-white/60 hover:border-[#C9A96E] flex items-center justify-center text-white hover:text-[#07241C] shadow-2xl transition-all duration-300 hover:scale-110"
            >
              <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-current transition-transform group-hover/btn:scale-110" />
            </button>

            <span className="text-xs sm:text-sm font-medium tracking-widest uppercase text-[#E5CD9A] drop-shadow-md">
              {t.playVideo}
            </span>
          </div>
        </div>
      </div>

      {/* Video Modal Popup */}
      <AnimatePresence>
        {isPlayingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-5xl aspect-[16/9] rounded-3xl overflow-hidden border border-[#C9A96E] shadow-2xl bg-black"
            >
              <button
                onClick={() => setIsPlayingModal(false)}
                className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/70 hover:bg-black text-white"
              >
                <X className="w-6 h-6" />
              </button>

              {!videoFailed ? (
                <video
                  autoPlay
                  controls
                  playsInline
                  poster="/src/assets/images/clinic_hero_poster_1786040758502.jpg"
                  className="w-full h-full object-cover"
                  onError={() => setVideoFailed(true)}
                >
                  <source src={CLINIC_TOUR_VIDEO_URL} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-black text-white/70 text-sm px-6 text-center">
                  <img
                    src="/src/assets/images/clinic_hero_poster_1786040758502.jpg"
                    alt="Clinic Tour"
                    className="w-full h-full object-cover absolute inset-0 opacity-30"
                  />
                  <span className="relative z-10">
                    {lang === 'en'
                      ? 'Video is temporarily unavailable. Please try again shortly.'
                      : 'الفيديو غير متوفر مؤقتاً. يرجى المحاولة لاحقاً.'}
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
