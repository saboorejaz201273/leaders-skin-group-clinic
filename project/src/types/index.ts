export type Language = 'en' | 'ar';
export type ThemeMode = 'light' | 'dark';

export interface Treatment {
  id: string;
  title: string;
  titleAr: string;
  category: 'laser' | 'facial' | 'injectable' | 'dermatology' | 'body';
  shortDesc: string;
  shortDescAr: string;
  fullDesc: string;
  fullDescAr: string;
  benefits: string[];
  benefitsAr: string[];
  duration: string;
  durationAr: string;
  downtime: string;
  downtimeAr: string;
  iconName: string;
  imageUrl: string;
  popular?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  specialty: string;
  specialtyAr: string;
  qualifications: string[];
  qualificationsAr: string[];
  experience: string;
  experienceAr: string;
  imageUrl: string;
  bio: string;
  bioAr: string;
  languages: string[];
}

export interface BeforeAfterPair {
  id: string;
  treatmentName: string;
  treatmentNameAr: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  sessionsCount: number;
  timeframe: string;
  timeframeAr: string;
  notes: string;
  notesAr: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  commentAr: string;
  verified: boolean;
  treatmentTaken?: string;
  avatarUrl?: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  nameAr: string;
  brand: string;
  category: 'laser' | 'tightening' | 'facial' | 'body' | 'microneedling';
  shortDesc: string;
  shortDescAr: string;
  fullDesc: string;
  fullDescAr: string;
  imageUrl: string;
  fdaApproved: boolean;
  wavelengthSpecs?: string;
  wavelengthSpecsAr?: string;
  targetedConcerns: string[];
  targetedConcernsAr: string[];
  keyFeatures: string[];
  keyFeaturesAr: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
  category: 'general' | 'treatments' | 'booking' | 'aftercare';
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  doctor: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

export interface SkinQuizAnswers {
  concern: string;
  targetArea: string;
  ageGroup: string;
  skinType: string;
}
