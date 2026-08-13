import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Language, ThemeMode } from './types';
import { SEOHead } from './components/SEOHead';
import { ScrollProgress } from './components/ScrollProgress';
import { CursorFollower } from './components/CursorFollower';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

// Below-the-fold sections are code-split so the first paint only downloads
// what's needed for the hero + navbar. Each chunk loads in the background
// as the user scrolls / navigates, instead of blocking initial page load.
const About = lazy(() => import('./components/About').then(m => ({ default: m.About })));
const Services = lazy(() => import('./components/Services').then(m => ({ default: m.Services })));
const Equipment = lazy(() => import('./components/Equipment').then(m => ({ default: m.Equipment })));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs').then(m => ({ default: m.WhyChooseUs })));
const BeforeAfter = lazy(() => import('./components/BeforeAfter').then(m => ({ default: m.BeforeAfter })));
const Doctors = lazy(() => import('./components/Doctors').then(m => ({ default: m.Doctors })));
const ClinicTourVideo = lazy(() => import('./components/ClinicTourVideo').then(m => ({ default: m.ClinicTourVideo })));
const Testimonials = lazy(() => import('./components/Testimonials').then(m => ({ default: m.Testimonials })));
const BookingSection = lazy(() => import('./components/BookingSection').then(m => ({ default: m.BookingSection })));
const FAQSection = lazy(() => import('./components/FAQSection').then(m => ({ default: m.FAQSection })));
const ContactSection = lazy(() => import('./components/ContactSection').then(m => ({ default: m.ContactSection })));
const Footer = lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const FloatingQuickActions = lazy(() => import('./components/FloatingQuickActions').then(m => ({ default: m.FloatingQuickActions })));
const SkinQuizModal = lazy(() => import('./components/SkinQuizModal').then(m => ({ default: m.SkinQuizModal })));

// Lightweight, dependency-free placeholder shown for a split second while a
// lazy chunk loads — keeps layout stable without pulling in extra CSS/JS.
const SectionFallback: React.FC = () => (
  <div className="w-full py-24 flex items-center justify-center bg-[#07241C]">
    <div className="w-8 h-8 rounded-full border-2 border-[#C9A96E]/30 border-t-[#C9A96E] animate-spin" />
  </div>
);

// Home Page Component
const HomePage: React.FC<{
  lang: Language;
  onBookClick: () => void;
  onSkinQuizClick: () => void;
  onSelectTreatment: (t: string) => void;
  onSelectDoctor: (d: string) => void;
}> = ({ lang, onBookClick, onSkinQuizClick, onSelectTreatment, onSelectDoctor }) => (
  <>
    <Hero lang={lang} onBookClick={onBookClick} onSkinQuizClick={onSkinQuizClick} />
    <Suspense fallback={<SectionFallback />}>
      <About lang={lang} />
      <Services lang={lang} onSelectTreatmentForBooking={onSelectTreatment} />
      <Equipment lang={lang} onBookClick={(tr) => onBookClick()} />
      <WhyChooseUs lang={lang} />
      <BeforeAfter lang={lang} />
      <Doctors lang={lang} onBookDoctor={onSelectDoctor} />
      <ClinicTourVideo lang={lang} />
      <Testimonials lang={lang} />
      <ContactSection lang={lang} />
    </Suspense>
  </>
);

function AppContent() {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const navigate = useNavigate();

  // Sync RTL and Document Language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Sync Dark/Light Mode
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const goToBooking = () => {
    navigate('/book');
  };

  const handleSelectTreatmentForBooking = (treatmentName: string) => {
    setSelectedTreatment(treatmentName);
    navigate('/book');
  };

  const handleSelectDoctorForBooking = (doctorName: string) => {
    setSelectedDoctor(doctorName);
    navigate('/book');
  };

  return (
    <div className="min-h-screen relative font-sans selection:bg-[#C9A96E] selection:text-[#07241C]">
      {/* Scroll to Top on page change */}
      <ScrollToTop />

      {/* Dynamic SEO Metadata */}
      <SEOHead lang={lang} />

      {/* Top Scroll Golden Progress */}
      <ScrollProgress />

      {/* Ambient Cursor Effect for Desktop */}
      <CursorFollower />

      {/* Header Navigation */}
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        theme={theme}
        onThemeToggle={toggleTheme}
        onBookClick={goToBooking}
        onSkinQuizClick={() => setIsQuizOpen(true)}
      />

      {/* Multi-Page Routes */}
      <main className="pt-20">
        <Suspense fallback={<SectionFallback />}>
          <Routes>
          <Route
            path="/"
            element={
              <HomePage
                lang={lang}
                onBookClick={goToBooking}
                onSkinQuizClick={() => setIsQuizOpen(true)}
                onSelectTreatment={handleSelectTreatmentForBooking}
                onSelectDoctor={handleSelectDoctorForBooking}
              />
            }
          />
          <Route
            path="/about"
            element={
              <>
                <About lang={lang} />
                <ClinicTourVideo lang={lang} />
                <WhyChooseUs lang={lang} />
              </>
            }
          />
          <Route
            path="/services"
            element={
              <Services
                lang={lang}
                onSelectTreatmentForBooking={handleSelectTreatmentForBooking}
              />
            }
          />
          <Route
            path="/equipment"
            element={
              <Equipment
                lang={lang}
                onBookClick={(trName) => {
                  if (trName) setSelectedTreatment(trName);
                  navigate('/book');
                }}
              />
            }
          />
          <Route path="/why-us" element={<WhyChooseUs lang={lang} />} />
          <Route path="/before-after" element={<BeforeAfter lang={lang} />} />
          <Route
            path="/doctors"
            element={
              <Doctors
                lang={lang}
                onBookDoctor={handleSelectDoctorForBooking}
              />
            }
          />
          <Route path="/reviews" element={<Testimonials lang={lang} />} />
          <Route path="/faq" element={<FAQSection lang={lang} />} />
          <Route path="/contact" element={<ContactSection lang={lang} />} />
          <Route
            path="/book"
            element={
              <BookingSection
                lang={lang}
                preselectedTreatment={selectedTreatment}
                preselectedDoctor={selectedDoctor}
              />
            }
          />
        </Routes>
        </Suspense>
      </main>

      {/* Footer */}
      <Suspense fallback={null}>
        <Footer lang={lang} />
      </Suspense>

      {/* Floating Quick Action Buttons */}
      <Suspense fallback={null}>
        <FloatingQuickActions lang={lang} onBookClick={goToBooking} />
      </Suspense>

      {/* AI Skin Assessment Modal Quiz */}
      <Suspense fallback={null}>
        <SkinQuizModal
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
          lang={lang}
          onBookTreatment={handleSelectTreatmentForBooking}
        />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
