"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Calendar, Target, Dumbbell } from "lucide-react";
import { workoutTemplates } from "@/data/site-data";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import type { WorkoutGoal, ExperienceLevel } from "@/types";
import type { WorkoutPlan } from "@/types";

/** AI-powered workout recommendation generator */
export function AIWorkoutSection() {
  const [goal, setGoal] = useState<WorkoutGoal>("muscle-gain");
  const [experience, setExperience] = useState<ExperienceLevel>("intermediate");
  const [frequency, setFrequency] = useState("4");
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setPlan(null);

    // Simulate AI generation delay
    setTimeout(() => {
      const key = `${goal}-${experience}`;
      const template = workoutTemplates[key];
      if (template) {
        setPlan(template);
      }
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <section
      id="ai-workout"
      className="section-padding relative overflow-hidden"
      aria-label="AI Workout Recommendations"
    >
      <div className="orb absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 bg-purple-500/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="AI Powered"
          title="Smart Workout Recommendations"
          subtitle="Get personalized workout plans generated based on your goals, experience, and training schedule."
        />

        <div className="mx-auto max-w-4xl">
          <GlassCard hover={false} className="mb-8 p-8">
            <div className="grid gap-6 sm:grid-cols-3">
              <Select
                label="Training Goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as WorkoutGoal)}
                options={[
                  { value: "muscle-gain", label: "Muscle Gain" },
                  { value: "fat-loss", label: "Fat Loss" },
                  { value: "strength", label: "Strength" },
                  { value: "endurance", label: "Endurance" },
                  { value: "general", label: "General Fitness" },
                ]}
              />
              <Select
                label="Experience Level"
                value={experience}
                onChange={(e) =>
                  setExperience(e.target.value as ExperienceLevel)
                }
                options={[
                  { value: "beginner", label: "Beginner" },
                  { value: "intermediate", label: "Intermediate" },
                  { value: "advanced", label: "Advanced" },
                ]}
              />
              <Select
                label="Training Frequency"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                options={[
                  { value: "2", label: "2 days/week" },
                  { value: "3", label: "3 days/week" },
                  { value: "4", label: "4 days/week" },
                  { value: "5", label: "5 days/week" },
                  { value: "6", label: "6 days/week" },
                ]}
              />
            </div>

            <Button
              className="mt-8 w-full sm:w-auto"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              <Sparkles size={18} />
              {isGenerating ? "Generating Plan..." : "Generate Workout Plan"}
            </Button>
          </GlassCard>

          <AnimatePresence mode="wait">
            {isGenerating && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-12"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="h-12 w-12 rounded-full border-2 border-transparent border-t-accent border-r-purple-500"
                />
                <p className="mt-4 text-text-secondary">
                  AI is crafting your perfect workout...
                </p>
              </motion.div>
            )}

            {plan && !isGenerating && (
              <motion.div
                key="plan"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
              >
                <GlassCard gradient hover={false} className="p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient">
                      <Dumbbell size={22} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold">
                        {plan.title}
                      </h3>
                      <p className="text-sm text-accent">{plan.focus}</p>
                    </div>
                  </div>

                  <div className="mb-6 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm">
                      <Target size={14} className="text-accent" />
                      {goal.replace("-", " ")}
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm">
                      <Calendar size={14} className="text-accent" />
                      {frequency} days/week
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm">
                      <Sparkles size={14} className="text-accent" />
                      {plan.duration}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {plan.days.map((day, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm"
                      >
                        {day}
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
