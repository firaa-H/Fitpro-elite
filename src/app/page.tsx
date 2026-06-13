import { HeroSection } from "@/components/sections/HeroSection";
import { StatisticsSection } from "@/components/sections/StatisticsSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { BMICalculatorSection } from "@/components/sections/BMICalculatorSection";
import { WorkoutCalculatorSection } from "@/components/sections/WorkoutCalculatorSection";
import { AIWorkoutSection } from "@/components/sections/AIWorkoutSection";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { NutritionSection } from "@/components/sections/NutritionSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

/** FitPro Elite homepage — all 15 premium sections */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatisticsSection />
      <ProgramsSection />
      <BMICalculatorSection />
      <WorkoutCalculatorSection />
      <AIWorkoutSection />
      <TrainersSection />
      <PricingSection />
      <GallerySection />
      <TestimonialsSection />
      <NutritionSection />
      <BookingSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
