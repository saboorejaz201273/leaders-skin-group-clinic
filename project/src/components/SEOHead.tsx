import React, { useEffect } from 'react';
import { Language } from '../types';
import { CLINIC_INFO, FAQS } from '../data/clinicData';

interface SEOHeadProps {
  lang: Language;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ lang }) => {
  useEffect(() => {
    // Page Title
    const title = lang === 'en'
      ? `${CLINIC_INFO.name} | Luxury Dermatology & Aesthetic Clinic Doha Qatar`
      : `${CLINIC_INFO.nameAr} | أفضل عيادة جلدية وتجميل بالليزر في الدوحة قطر`;
    document.title = title;

    // Schema.org Structured Data
    const medicalClinicSchema = {
      "@context": "https://schema.org",
      "@type": ["MedicalClinic", "LocalBusiness"],
      "name": CLINIC_INFO.name,
      "alternateName": CLINIC_INFO.nameAr,
      "image": "https://leadersclinic.qa/logo.png",
      "@id": "https://leadersclinic.qa/#clinic",
      "url": "https://leadersclinic.qa",
      "telephone": CLINIC_INFO.phone,
      "priceRange": "$$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "826 Zone, Villa 108, Al Mabahej Street, 66 Onaiza",
        "addressLocality": "Doha",
        "addressCountry": "QA"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": CLINIC_INFO.coordinates.lat,
        "longitude": CLINIC_INFO.coordinates.lng
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday"
        ],
        "opens": "09:00",
        "closes": "19:00"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": CLINIC_INFO.googleRating,
        "reviewCount": CLINIC_INFO.reviewCount,
        "bestRating": "5",
        "worstRating": "1"
      },
      "medicalSpecialty": [
        "Dermatology",
        "PlasticSurgery"
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": FAQS.map((f) => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    };

    // Inject Scripts
    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.text = JSON.stringify(medicalClinicSchema);
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.text = JSON.stringify(faqSchema);
    document.head.appendChild(script2);

    return () => {
      document.head.removeChild(script1);
      document.head.removeChild(script2);
    };
  }, [lang]);

  return null;
};
