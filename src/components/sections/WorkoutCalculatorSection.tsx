"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Clock, TrendingUp } from "lucide-react";
import {
  calculateCaloriesBurned,
  getFitnessLevel,
} from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import type { WorkoutIntensity, ExperienceLevel } from "@/types";

/** Workout calculator for calories, duration, and fitness level */
export function WorkoutCalculatorSection() {
  const [duration, setDuration] = useState("");
  const [weight, setWeight] = useState("");
  const [intensity, setIntensity] = useState<WorkoutIntensity>("moderate");
  const [frequency, setFrequency] = useState("3");
  const [experience, setExperience] = useState<ExperienceLevel>("intermediate");
  const [results, setResults] = useState<{
    calories: number;
    level: string;
    description: string;
  } | null>(null);

  const handleCalculate = () => {
    const d = parseFloat(duration);
    const w = parseFloat(weight);
    const f = parseInt(frequency);
    if (d > 0 && w > 0) {
      const calories = calculateCaloriesBurned(d, intensity, w);
      const fitness = getFitnessLevel(f, experience);
      setResults({
        calories,
        level: fitness.level,
        description: fitness.description,
      });
    }
  };

  return (
    <section
      id="workout-calculator"
      className="section-padding bg-secondary/30"
      aria-label="Workout Calculator"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Workout Tools"
          title="Workout Calculator"
          subtitle="Estimate calories burned and get your personalized fitness level assessment."
        />

        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
          <GlassCard hover={false} className="p-8">
            <div className="grid gap-6">
              <Input
                label="Workout Duration (minutes)"
                type="number"
                placeholder="45"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                min="5"
                max="180"
              />
              <Input
                label="Body Weight (kg)"
                type="number"
                placeholder="75"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                min="30"
                max="300"
              />
              <Select
                label="Workout Intensity"
                value={intensity}
                onChange={(e) =>
                  setIntensity(e.target.value as WorkoutIntensity)
                }
                options={[
                  { value: "low", label: "Low (Walking, Yoga)" },
                  { value: "moderate", label: "Moderate (Jogging, Weights)" },
                  { value: "high", label: "High (HIIT, CrossFit)" },
                  { value: "extreme", label: "Extreme (Competition)" },
                ]}
              />
              <Select
                label="Weekly Training Frequency"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                options={[
                  { value: "1", label: "1-2 days/week" },
                  { value: "3", label: "3-4 days/week" },
                  { value: "5", label: "5-6 days/week" },
                  { value: "7", label: "Every day" },
                ]}
              />
              <Select
                label="Experience Level"
                value={experience}
                onChange={(e) =>
                  setExperience(e.target.value as ExperienceLevel)
                }
                options={[
                  { value: "beginner", label: "Beginner (< 1 year)" },
                  { value: "intermediate", label: "Intermediate (1-3 years)" },
                  { value: "advanced", label: "Advanced (3+ years)" },
                ]}
              />
              <Button
                className="w-full"
                onClick={handleCalculate}
                disabled={!duration || !weight}
              >
                Calculate Results
              </Button>
            </div>
          </GlassCard>

          <AnimatePresence mode="wait">
            {results ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <GlassCard hover={false} className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/20">
                      <Flame size={22} className="text-orange-400" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">
                        Calories Burned
                      </p>
                      <p className="font-display text-3xl font-bold gradient-text">
                        {results.calories} kcal
                      </p>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard hover={false} className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                      <Clock size={22} className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">
                        Workout Duration
                      </p>
                      <p className="font-display text-3xl font-bold">
                        {duration} min
                      </p>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard hover={false} className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20">
                      <TrendingUp size={22} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">
                        Fitness Level
                      </p>
                      <p className="font-display text-3xl font-bold text-accent">
                        {results.level}
                      </p>
                      <p className="mt-1 text-sm text-text-secondary">
                        {results.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center"
              >
                <GlassCard
                  hover={false}
                  className="flex h-full min-h-[300px] w-full flex-col items-center justify-center p-8 text-center"
                >
                  <TrendingUp size={48} className="mb-4 text-white/20" />
                  <p className="text-text-secondary">
                    Fill in your workout details and click calculate to see
                    personalized results.
                  </p>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
