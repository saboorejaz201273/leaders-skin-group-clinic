import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, Sparkles, CheckCircle, Download, RefreshCw } from 'lucide-react';
import { Language, AppointmentFormData } from '../types';
import { translations } from '../data/translations';
import { TREATMENTS, DOCTORS, CLINIC_INFO } from '../data/clinicData';

interface BookingSectionProps {
  lang: Language;
  preselectedTreatment?: string;
  preselectedDoctor?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  lang,
  preselectedTreatment = '',
  preselectedDoctor = '',
}) => {
  const t = translations[lang].booking;

  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    treatment: preselectedTreatment || TREATMENTS[0].title,
    doctor: preselectedDoctor || 'Any Doctor',
    preferredDate: '',
    preferredTime: '10:00 AM',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C9A96E', '#0D3B2E', '#E5CD9A', '#ffffff'],
        });
      } catch (err) {
        // Fallback
      }
    }, 1200);
  };

  const downloadCalendarEvent = () => {
    const title = `Leaders Clinic Appointment - ${formData.treatment}`;
    const desc = `Appointment at Leaders Skin Group & Clinic, Villa 108 Onaiza Doha with ${formData.doctor}.`;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Leaders Skin Clinic Doha//EN
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:${desc}
LOCATION:${CLINIC_INFO.address}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Leaders_Clinic_Appointment.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="book" className="py-24 relative bg-[#F8F7F4] dark:bg-[#0A120E] text-[#111111] dark:text-[#F0ECE1] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D3B2E]/10 dark:bg-[#0D3B2E]/50 border border-[#C9A96E]/30 text-[#0D3B2E] dark:text-[#E5CD9A] text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
            <span>{t.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight mb-6 text-[#0D3B2E] dark:text-white"
          >
            {t.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 dark:text-gray-300 font-light leading-relaxed"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Glass Form Container */}
        <div className="max-w-3xl mx-auto rounded-3xl bg-[#0D3B2E] text-white p-8 sm:p-12 border border-[#C9A96E]/40 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{t.nameLabel} *</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={t.namePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{t.phoneLabel} *</span>
                    </label>
                    <div className="flex">
                      <span className="px-3 py-3 bg-white/20 rounded-l-xl border border-r-0 border-white/20 text-xs font-bold text-[#E5CD9A] flex items-center">
                        +974
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-r-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{t.emailLabel}</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                    />
                  </div>

                  {/* Treatment Selector */}
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{t.treatmentLabel} *</span>
                    </label>
                    <select
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#07241C] border border-white/20 text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                    >
                      {TREATMENTS.map((tr) => (
                        <option key={tr.id} value={tr.title}>
                          {lang === 'en' ? tr.title : tr.titleAr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Doctor Selector */}
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2">
                      {t.doctorLabel}
                    </label>
                    <select
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#07241C] border border-white/20 text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                    >
                      <option value="Any Doctor">{t.anyDoctor}</option>
                      {DOCTORS.map((doc) => (
                        <option key={doc.id} value={doc.name}>
                          {lang === 'en' ? doc.name : doc.nameAr}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2 flex items-center gap-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{t.dateLabel} *</span>
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      required
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#07241C] border border-white/20 text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                    />
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{t.timeLabel}</span>
                    </label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#07241C] border border-white/20 text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                    >
                      {['09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '04:00 PM', '05:30 PM', '06:30 PM'].map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="block text-xs uppercase font-bold text-[#E5CD9A] mb-2">
                    {t.notesLabel}
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder={t.notesPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#C9A96E] via-[#E5CD9A] to-[#C9A96E] text-[#07241C] font-bold text-sm tracking-widest uppercase shadow-xl hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>{t.submitting}</span>
                    </>
                  ) : (
                    <>
                      <CalendarIcon className="w-5 h-5" />
                      <span>{t.submitBtn}</span>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 rounded-full bg-[#C9A96E]/20 border-2 border-[#C9A96E] flex items-center justify-center mx-auto mb-6 text-[#C9A96E]">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-3">
                  {t.successTitle}
                </h3>

                <p className="text-sm text-white/80 font-light max-w-md mx-auto mb-8">
                  {t.successDesc}
                </p>

                <div className="p-6 rounded-2xl bg-[#07241C] border border-[#C9A96E]/30 text-left max-w-md mx-auto mb-8 text-xs text-white/90 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-white/60">Patient:</span>
                    <span className="font-bold text-[#E5CD9A]">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Treatment:</span>
                    <span className="font-bold text-[#E5CD9A]">{formData.treatment}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Date & Time:</span>
                    <span className="font-bold text-[#E5CD9A]">{formData.preferredDate} @ {formData.preferredTime}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={downloadCalendarEvent}
                    className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-[#C9A96E]" />
                    <span>{t.addToCalendar}</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        treatment: TREATMENTS[0].title,
                        doctor: 'Any Doctor',
                        preferredDate: '',
                        preferredTime: '10:00 AM',
                        notes: '',
                      });
                    }}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E5CD9A] text-[#07241C] text-xs font-bold uppercase tracking-wider"
                  >
                    {t.bookAnother}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
