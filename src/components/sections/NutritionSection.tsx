"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Utensils, Beef, Wheat, Droplets } from "lucide-react";
import { nutritionPlans } from "@/data/site-data";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

/** Nutrition planner with macro breakdowns and meal examples */
export function NutritionSection() {
  const [activePlan, setActivePlan] = useState(nutritionPlans[0].id);
  const plan = nutritionPlans.find((p) => p.id === activePlan)!;

  return (
    <section
      id="nutrition"
      className="section-padding bg-secondary/30"
      aria-label="Nutrition Planner"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Nutrition"
          title="Personalized Nutrition Plans"
          subtitle="Fuel your transformation with scientifically designed meal plans tailored to your goals."
        />

        {/* Plan tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {nutritionPlans.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePlan(p.id)}
              className={cn(
                "rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300",
                activePlan === p.id
                  ? "bg-accent-gradient text-white shadow-glow"
                  : "glass-panel text-text-secondary hover:text-white"
              )}
            >
              {p.name}
            </button>
          ))}
        </div>

        <motion.div
          key={activePlan}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <GlassCard hover={false} gradient className="p-8 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-2">
              {/* Left: Overview */}
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <Utensils size={24} className="text-accent" />
                  <h3 className="font-display text-2xl font-bold">
                    {plan.name}
                  </h3>
                </div>
                <p className="text-text-secondary">{plan.description}</p>

                <div className="mt-8">
                  <p className="text-sm uppercase tracking-wider text-text-secondary">
                    Daily Calories
                  </p>
                  <p className="font-display text-5xl font-bold gradient-text">
                    {plan.calories.toLocaleString()}
                    <span className="text-lg text-text-secondary"> kcal</span>
                  </p>
                </div>

                {/* Macros */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {[
                    {
                      label: "Protein",
                      value: plan.macros.protein,
                      unit: "g",
                      icon: Beef,
                      color: "text-red-400",
                    },
                    {
                      label: "Carbs",
                      value: plan.macros.carbs,
                      unit: "g",
                      icon: Wheat,
                      color: "text-yellow-400",
                    },
                    {
                      label: "Fats",
                      value: plan.macros.fats,
                      unit: "g",
                      icon: Droplets,
                      color: "text-blue-400",
                    },
                  ].map((macro) => (
                    <div
                      key={macro.label}
                      className="rounded-xl border border-white/5 bg-white/5 p-4 text-center"
                    >
                      <macro.icon
                        size={20}
                        className={`mx-auto mb-2 ${macro.color}`}
                      />
                      <p className="font-display text-2xl font-bold">
                        {macro.value}
                        <span className="text-sm text-text-secondary">
                          {macro.unit}
                        </span>
                      </p>
                      <p className="text-xs text-text-secondary">
                        {macro.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Meals */}
              <div>
                <h4 className="mb-4 font-display text-lg font-semibold">
                  Sample Daily Meals
                </h4>
                <div className="space-y-3">
                  {plan.meals.map((meal, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-xs font-bold text-accent">
                        {i + 1}
                      </span>
                      <p className="text-sm text-text-secondary">{meal}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
