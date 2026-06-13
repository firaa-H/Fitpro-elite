/** Core type definitions for FitPro Elite template */

export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  level: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  expertise: string[];
  social: { platform: string; url: string }[];
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface Transformation {
  id: string;
  name: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  result: string;
}

export interface NutritionPlan {
  id: string;
  name: string;
  description: string;
  calories: number;
  macros: { protein: number; carbs: number; fats: number };
  meals: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface WorkoutPlan {
  title: string;
  days: string[];
  focus: string;
  duration: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  goal: string;
  preferredTime: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  goal?: string;
  preferredTime?: string;
}

export type Theme = "dark" | "light";

export type WorkoutGoal =
  | "muscle-gain"
  | "fat-loss"
  | "strength"
  | "endurance"
  | "general";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type WorkoutIntensity = "low" | "moderate" | "high" | "extreme";

export type Gender = "male" | "female" | "other";
