// ─────────────────────────────────────────────────────────────────────────
// Core domain types. These describe the shape of data regardless of whether
// it comes from local mock data or a real REST/GraphQL API later.
// ─────────────────────────────────────────────────────────────────────────

export type Role = "PATIENT" | "DOCTOR" | "ADMIN";

export interface SocialLinks {
  instagram?: string;
  linkedin?: string;
  website?: string;
}

export interface Doctor {
  id: string;
  slug: string;
  fullName: string;
  title: string;
  specialization: string;
  specializationSlug: string;
  yearsExperience: number;
  photo: string;
  bio: string;
  education: string[];
  certificates: string[];
  languages: string[];
  rating: number; // 0-5
  reviewCount: number;
  patientsServed: number;
  treatmentTypes: string[]; // service slugs
  clinicLocation: string;
  workingHours: string;
  availableDays: DayOfWeek[];
  social: SocialLinks;
  featured?: boolean;
}

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  procedure: string[];
  duration: string;
  startingPrice: number;
  recoveryInfo: string;
  faqs: FAQItem[];
  recommendedDoctorIds: string[];
}

export interface AvailabilitySlot {
  id: string;
  doctorId: string;
  date: string; // ISO date, e.g. 2026-08-03
  day: DayOfWeek;
  time: string; // e.g. "09:00 AM"
  isBooked: boolean;
}

export type AppointmentStatus =
  | "CONFIRMED"
  | "PENDING"
  | "CANCELLED"
  | "COMPLETED";

export interface Patient {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface Appointment {
  id: string;
  reference: string;
  patient: Patient;
  doctorId: string;
  serviceId: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  location: string;
  notes?: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  patientPhoto: string;
  rating: number;
  quote: string;
  serviceSlug: string;
  doctorId: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  treatmentSlug: string;
  beforeAfter?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  readTime: string;
}

// ─────────────────────────────────────────────────────────────────────────
// Booking flow (client-side wizard state)
// ─────────────────────────────────────────────────────────────────────────

export interface PatientInfoInput {
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface BookingDraft {
  serviceId?: string;
  doctorId?: string;
  date?: string;
  day?: DayOfWeek;
  time?: string;
  patient?: PatientInfoInput;
}

export interface CreateAppointmentInput {
  serviceId: string;
  doctorId: string;
  date: string;
  time: string;
  patient: PatientInfoInput;
}

// ─────────────────────────────────────────────────────────────────────────
// Generic API envelope — mirrors what a real backend would return, so the
// service layer and UI never need to change shape when swapped for REST.
// ─────────────────────────────────────────────────────────────────────────

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: { message: string; code?: string };
}

export type ApiResult<T> = ApiSuccess<T> | ApiError;
