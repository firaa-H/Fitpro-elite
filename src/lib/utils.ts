import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes with conflict resolution */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format number with commas for display */
export function formatNumber(num: number): string {
  return num.toLocaleString("en-US");
}

/** Calculate BMI from height (cm) and weight (kg) */
export function calculateBMI(heightCm: number, weightKg: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

/** Get BMI category label and color */
export function getBMICategory(bmi: number): {
  label: string;
  color: string;
  description: string;
} {
  if (bmi < 18.5)
    return {
      label: "Underweight",
      color: "text-blue-400",
      description: "Consider a nutrition plan to reach a healthy weight.",
    };
  if (bmi < 25)
    return {
      label: "Normal",
      color: "text-green-400",
      description: "Great! You're in a healthy weight range.",
    };
  if (bmi < 30)
    return {
      label: "Overweight",
      color: "text-yellow-400",
      description: "A structured fitness plan can help optimize your health.",
    };
  return {
    label: "Obese",
    color: "text-red-400",
    description: "Consult with our trainers for a personalized program.",
  };
}

/** Estimate calories burned based on workout parameters */
export function calculateCaloriesBurned(
  durationMin: number,
  intensity: "low" | "moderate" | "high" | "extreme",
  weightKg: number
): number {
  const metValues = { low: 3.5, moderate: 6, high: 8.5, extreme: 11 };
  const met = metValues[intensity];
  return Math.round((met * weightKg * durationMin) / 60);
}

/** Determine fitness level from workout frequency and experience */
export function getFitnessLevel(
  frequency: number,
  experience: string
): { level: string; description: string } {
  const expScore =
    experience === "beginner" ? 1 : experience === "intermediate" ? 2 : 3;
  const score = frequency + expScore;

  if (score <= 3)
    return {
      level: "Beginner",
      description: "Focus on building consistency and proper form.",
    };
  if (score <= 5)
    return {
      level: "Intermediate",
      description: "Ready for progressive overload and varied training.",
    };
  return {
    level: "Advanced",
    description: "Elite-level programming with periodization recommended.",
  };
}

/** Smooth scroll to element by ID */
export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/** Validate email format */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Validate phone format (basic) */
export function isValidPhone(phone: string): boolean {
  return /^[\d\s\-+()]{10,}$/.test(phone);
}
