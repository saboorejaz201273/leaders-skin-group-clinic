import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { ShieldCheck, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Globe, ArrowUp } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang].footer;
  const navT = translations[lang].nav;
  const [sitemapOpen, setSitemapOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07241C] text-white pt-20 pb-10 border-t border-[#C9A96E]/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Logo variant="gold" size="lg" />

            <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed max-w-sm">
              {t.description}
            </p>

            <div className="p-4 rounded-2xl bg-[#0D3B2E] border border-[#C9A96E]/30 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-[#C9A96E] flex-shrink-0" />
              <div>
                <span className="font-bold text-xs text-[#E5CD9A] block">
                  {t.qatarLicense}
                </span>
                <span className="text-[10px] text-white/70 font-light block">
                  License No. MoPH/QA/2026/826
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com" },
                { icon: <Facebook className="w-4 h-4" />, href: "https://facebook.com" },
                { icon: <Twitter className="w-4 h-4" />, href: "https://twitter.com" },
                { icon: <Globe className="w-4 h-4" />, href: "https://leadersclinic.qa" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C9A96E] hover:text-[#07241C] flex items-center justify-center text-white transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-serif-luxury font-bold text-lg mb-4 text-[#E5CD9A]">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-xs text-white/80 font-light">
              <li><Link to="/" className="hover:text-[#C9A96E] transition-colors">{navT.home}</Link></li>
              <li><Link to="/about" className="hover:text-[#C9A96E] transition-colors">{navT.about}</Link></li>
              <li><Link to="/services" className="hover:text-[#C9A96E] transition-colors">{navT.services}</Link></li>
              <li><Link to="/equipment" className="hover:text-[#C9A96E] transition-colors">{navT.equipment}</Link></li>
              <li><Link to="/before-after" className="hover:text-[#C9A96E] transition-colors">{navT.beforeAfter}</Link></li>
              <li><Link to="/doctors" className="hover:text-[#C9A96E] transition-colors">{navT.doctors}</Link></li>
              <li><Link to="/reviews" className="hover:text-[#C9A96E] transition-colors">{navT.reviews}</Link></li>
            </ul>
          </div>

          {/* Col 3: Popular Procedures */}
          <div>
            <h4 className="font-serif-luxury font-bold text-lg mb-4 text-[#E5CD9A]">
              Top Treatments
            </h4>
            <ul className="space-y-2.5 text-xs text-white/80 font-light">
              {TREATMENTS.slice(0, 6).map((tr) => (
                <li key={tr.id}>
                  <Link to="/services" className="hover:text-[#C9A96E] transition-colors">
                    {lang === 'en' ? tr.title : tr.titleAr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 className="font-serif-luxury font-bold text-lg mb-4 text-[#E5CD9A]">
              Location & Contact
            </h4>
            <ul className="space-y-3 text-xs text-white/80 font-light">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A96E] flex-shrink-0 mt-0.5" />
                <span>{lang === 'en' ? CLINIC_INFO.address : CLINIC_INFO.addressAr}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C9A96E] flex-shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="hover:underline">{CLINIC_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C9A96E] flex-shrink-0" />
                <span>{CLINIC_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60 font-light">
          <p>© 2026 {t.rights}</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setSitemapOpen(!sitemapOpen)}
              className="hover:text-[#C9A96E] transition-colors underline"
            >
              XML Sitemap & Robots.txt
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/10 hover:bg-[#C9A96E] hover:text-[#07241C] text-white transition-all flex items-center justify-center"
              title="Back To Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sitemap & Robots.txt Modal */}
        {sitemapOpen && (
          <div className="mt-6 p-6 rounded-2xl bg-[#0D3B2E] border border-[#C9A96E]/40 text-xs font-mono text-white/90">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[#E5CD9A] font-bold">sitemap.xml Preview</span>
              <button onClick={() => setSitemapOpen(false)} className="text-white/60 hover:text-white">Close</button>
            </div>
            <pre className="overflow-x-auto text-[10px] text-emerald-300">
{`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://leadersclinic.qa/</loc><priority>1.0</priority></url>
  <url><loc>https://leadersclinic.qa/about</loc><priority>0.9</priority></url>
  <url><loc>https://leadersclinic.qa/services</loc><priority>0.9</priority></url>
  <url><loc>https://leadersclinic.qa/equipment</loc><priority>0.9</priority></url>
  <url><loc>https://leadersclinic.qa/doctors</loc><priority>0.8</priority></url>
  <url><loc>https://leadersclinic.qa/book</loc><priority>0.9</priority></url>
</urlset>`}
            </pre>
          </div>
        )}
      </div>
    </footer>
  );
};
