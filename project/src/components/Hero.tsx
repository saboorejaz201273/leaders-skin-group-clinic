import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Calendar, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { HERO_VIDEO_URL, CLINIC_INFO } from '../data/clinicData';

interface HeroProps {
  lang: Language;
  onBookClick: () => void;
  onSkinQuizClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onBookClick, onSkinQuizClick }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const t = translations[lang].hero;

  // Three.js Interactive Floating Gold Particles Background.
  // three.js is a large (~600KB) dependency, so it's dynamically imported
  // here instead of statically — this keeps it out of the main bundle and
  // lets the hero text/CTA render immediately while the particle effect
  // loads in the background a moment later.
  useEffect(() => {
    if (!canvasRef.current) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    import('three').then((THREE) => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 5;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Particle geometry
      const particlesCount = 120;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particlesCount * 3);
      const scales = new Float32Array(particlesCount);

      for (let i = 0; i < particlesCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 12;
        positions[i + 1] = (Math.random() - 0.5) * 12;
        positions[i + 2] = (Math.random() - 0.5) * 8;
        scales[i / 3] = Math.random() * 0.08 + 0.02;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      // Material
      const material = new THREE.PointsMaterial({
        color: 0xc9a96e, // Gold
        size: 0.05,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
      });

      const particlesMesh = new THREE.Points(geometry, material);
      scene.add(particlesMesh);

      // Animation Loop
      let animationFrameId: number;
      let mouseX = 0;
      let mouseY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      const clock = new THREE.Clock();

      const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = elapsedTime * 0.04 + mouseX * 0.5;
        particlesMesh.rotation.x = elapsedTime * 0.02 + mouseY * 0.5;

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      cleanup = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        renderer.dispose();
        geometry.dispose();
        material.dispose();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#07241C] text-white pt-24 pb-16">
      {/* Autoplay Full-Width Background Video */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/src/assets/images/clinic_hero_poster_1786040758502.jpg')" }}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/src/assets/images/clinic_hero_poster_1786040758502.jpg"
          className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.1] scale-105 transform transition-transform duration-1000"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>

        {/* Dark Luxury Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07241C] via-[#07241C]/60 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0D3B2E]/40 to-[#07241C]" />
      </div>

      {/* Three.js Interactive Floating Dust Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 pointer-events-none"
      />

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 flex flex-col items-center text-center">
        {/* Luxury Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D3B2E]/80 backdrop-blur-md border border-[#C9A96E]/40 text-[#E5CD9A] text-xs sm:text-sm font-medium tracking-wide mb-6 shadow-xl"
        >
          <Sparkles className="w-4 h-4 text-[#C9A96E]" />
          <span>{t.badge}</span>
        </motion.div>

        {/* Cinematic Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1] max-w-5xl mb-6 text-white drop-shadow-2xl"
        >
          {t.heading.split(' ').map((word, idx) => (
            <span key={idx} className={idx % 3 === 2 ? 'shimmer-text' : ''}>
              {word}{' '}
            </span>
          ))}
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="text-base sm:text-xl text-white/85 font-light max-w-3xl leading-relaxed mb-10"
        >
          {t.subheading}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-16"
        >
          <button
            onClick={onBookClick}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#C9A96E] via-[#E5CD9A] to-[#C9A96E] text-[#07241C] font-semibold text-sm sm:text-base tracking-wider uppercase shadow-[0_0_25px_rgba(201,169,110,0.4)] hover:shadow-[0_0_35px_rgba(201,169,110,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Calendar className="w-5 h-5 text-[#07241C]" />
            <span>{t.bookAppointment}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
          </button>

          <a
            href="#services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-medium text-sm sm:text-base tracking-wide hover:border-[#C9A96E] transition-all duration-300"
          >
            <span>{t.exploreTreatments}</span>
          </a>

          <button
            onClick={onSkinQuizClick}
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#0D3B2E]/90 hover:bg-[#0D3B2E] border border-[#C9A96E]/50 text-[#E5CD9A] font-medium text-sm tracking-wide shadow-lg hover:border-[#C9A96E] transition-all duration-300"
          >
            <Sparkles className="w-4 h-4 text-[#C9A96E]" />
            <span>{t.skinQuizBtn}</span>
          </button>
        </motion.div>

        {/* Floating Glass Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-6 rounded-3xl bg-[#0D3B2E]/70 backdrop-blur-xl border border-[#C9A96E]/30 shadow-2xl text-left"
        >
          {/* Stat 1 */}
          <div className="flex flex-col p-2 border-r border-[#C9A96E]/20 last:border-none">
            <div className="flex items-center gap-1 text-[#C9A96E] mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />
              ))}
            </div>
            <span className="font-serif-luxury font-bold text-2xl text-white">
              {CLINIC_INFO.googleRating}★
            </span>
            <span className="text-xs text-white/70 font-light">
              {t.stats.reviewsCount}
            </span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col p-2 border-r border-[#C9A96E]/20 last:border-none">
            <ShieldCheck className="w-5 h-5 text-[#C9A96E] mb-1" />
            <span className="font-serif-luxury font-bold text-2xl text-white">
              Villa 108
            </span>
            <span className="text-xs text-white/70 font-light">
              Onaiza, Doha Qatar
            </span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col p-2 border-r border-[#C9A96E]/20 last:border-none">
            <span className="font-serif-luxury font-bold text-2xl text-[#E5CD9A]">
              15+ Yrs
            </span>
            <span className="text-xs text-white/70 font-light">
              {t.stats.specialists}
            </span>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col p-2">
            <span className="font-serif-luxury font-bold text-2xl text-white">
              10,000+
            </span>
            <span className="text-xs text-white/70 font-light">
              {t.stats.patients}
            </span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="mt-12 inline-flex flex-col items-center gap-1 text-white/60 hover:text-[#C9A96E] transition-colors text-xs tracking-widest uppercase animate-bounce"
        >
          <span>Scroll To Discover</span>
          <ChevronDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
