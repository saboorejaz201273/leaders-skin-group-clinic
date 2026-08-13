import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Sun, Moon, PhoneCall, Calendar, Menu, X, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { Language, ThemeMode } from '../types';
import { translations } from '../data/translations';
import { CLINIC_INFO } from '../data/clinicData';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onThemeToggle: () => void;
  onBookClick: () => void;
  onSkinQuizClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLanguageChange,
  theme,
  onThemeToggle,
  onBookClick,
  onSkinQuizClick,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: t.home, path: '/' },
    { name: t.about, path: '/about' },
    { name: t.services, path: '/services' },
    { name: t.equipment, path: '/equipment' },
    { name: t.whyUs, path: '/why-us' },
    { name: t.beforeAfter, path: '/before-after' },
    { name: t.doctors, path: '/doctors' },
    { name: t.reviews, path: '/reviews' },
    { name: t.faq, path: '/faq' },
    { name: t.contact, path: '/contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#07241C] text-[#E5CD9A] text-xs py-2 px-4 text-center flex items-center justify-between font-light tracking-wide border-b border-[#C9A96E]/20 z-50 relative">
        <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-[#0D3B2E] text-[#C9A96E] px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-[#C9A96E]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {lang === 'en' ? 'Villa 108 Onaiza, Doha' : 'فيلا 108 عنيزة، الدوحة'}
            </span>
            <span className="hidden sm:inline text-white/80">
              {lang === 'en' ? CLINIC_INFO.hours : CLINIC_INFO.hoursAr}
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <PhoneCall className="w-3 h-3 text-[#C9A96E]" />
              <span dir="ltr">{CLINIC_INFO.phone}</span>
            </a>
            <button
              onClick={onSkinQuizClick}
              className="hidden md:flex items-center gap-1 text-[#C9A96E] hover:text-white transition-colors underline font-medium"
            >
              <Sparkles className="w-3 h-3" />
              <span>{t.skinQuiz}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D3B2E]/95 backdrop-blur-md shadow-xl py-3 border-b border-[#C9A96E]/20 text-white'
            : 'bg-gradient-to-b from-black/85 via-black/50 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <Logo variant="light" size={scrolled ? 'sm' : 'md'} />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-5 text-xs font-medium uppercase tracking-wide">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `transition-all relative py-1.5 px-1.5 rounded ${
                    isActive
                      ? 'text-[#C9A96E] font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#C9A96E]'
                      : 'text-white/85 hover:text-[#C9A96E]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Actions: Theme, Lang, Book */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => onLanguageChange(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-white font-medium"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#C9A96E]" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={onThemeToggle}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-white"
              title="Toggle Theme Mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#C9A96E]" />
              ) : (
                <Moon className="w-4 h-4 text-[#C9A96E]" />
              )}
            </button>

            {/* Book CTA */}
            <button
              onClick={() => {
                navigate('/book');
                onBookClick();
              }}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] text-xs font-semibold tracking-wide uppercase shadow-lg hover:shadow-[#C9A96E]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.bookBtn}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => onLanguageChange(lang === 'en' ? 'ar' : 'en')}
              className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-[#C9A96E] font-medium border border-white/20"
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/10 text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-28 left-0 right-0 z-40 bg-[#07241C] border-b border-[#C9A96E]/30 text-white p-6 shadow-2xl xl:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-medium py-2 border-b border-white/10 transition-colors ${
                      isActive ? 'text-[#C9A96E] font-semibold' : 'text-white/90 hover:text-[#C9A96E]'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={onThemeToggle}
                  className="flex items-center gap-2 text-xs text-[#C9A96E]"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSkinQuizClick();
                  }}
                  className="text-xs text-[#C9A96E] flex items-center gap-1 underline font-medium"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.skinQuiz}</span>
                </button>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/book');
                  onBookClick();
                }}
                className="w-full mt-3 py-3 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] text-xs font-semibold tracking-wide uppercase text-center shadow-lg"
              >
                {t.bookBtn}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
