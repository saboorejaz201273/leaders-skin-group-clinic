import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

interface LoadingScreenProps {
  onFinished?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinished }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            if (onFinished) onFinished();
          }, 400);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#07241C] text-white selection:bg-[#C9A96E]"
        >
          {/* Ambient Glow */}
          <div className="absolute w-96 h-96 bg-[#C9A96E]/15 rounded-full blur-3xl pointer-events-none animate-pulse" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-6 z-10"
          >
            <Logo variant="gold" size="xl" animated />

            <div className="w-64 h-[2px] bg-[#0D3B2E] rounded-full overflow-hidden mt-4 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C9A96E] to-[#FFF5DC]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-xs tracking-[0.3em] uppercase text-[#C9A96E]/80 font-light">
              Doha • Qatar
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
