"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Activity } from "lucide-react";
import { calculateBMI, getBMICategory } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import type { Gender } from "@/types";

/** Interactive BMI calculator with animated results */
export function BMICalculatorSection() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState<Gender>("male");
  const [bmi, setBmi] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleCalculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const result = calculateBMI(h, w);
      setBmi(parseFloat(result.toFixed(1)));
      setShowResult(true);
    }
  };

  const category = bmi ? getBMICategory(bmi) : null;

  return (
    <section
      id="bmi-calculator"
      className="section-padding relative overflow-hidden"
      aria-label="BMI Calculator"
    >
      <div className="orb absolute right-0 top-0 h-80 w-80 bg-accent/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Health Tools"
          title="BMI Calculator"
          subtitle="Calculate your Body Mass Index and discover your optimal training path."
        />

        <div className="mx-auto max-w-2xl">
          <GlassCard hover={false} className="p-8 sm:p-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient">
                <Calculator size={22} className="text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">
                  Body Mass Index
                </h3>
                <p className="text-sm text-text-secondary">
                  Enter your measurements below
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Input
                label="Height (cm)"
                type="number"
                placeholder="175"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                min="100"
                max="250"
              />
              <Input
                label="Weight (kg)"
                type="number"
                placeholder="75"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                min="30"
                max="300"
              />
            </div>

            <div className="mt-6">
              <Select
                label="Gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                options={[
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
              />
            </div>

            <Button
              className="mt-8 w-full"
              onClick={handleCalculate}
              disabled={!height || !weight}
            >
              <Activity size={18} />
              Calculate BMI
            </Button>

            <AnimatePresence>
              {showResult && bmi && category && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-8 overflow-hidden"
                >
                  <div className="rounded-2xl border border-white/10 bg-accent-gradient-soft p-6 text-center">
                    <p className="text-sm uppercase tracking-wider text-text-secondary">
                      Your BMI
                    </p>
                    <motion.p
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="mt-2 font-display text-5xl font-bold gradient-text"
                    >
                      {bmi}
                    </motion.p>
                    <p className={`mt-2 text-lg font-semibold ${category.color}`}>
                      {category.label}
                    </p>
                    <p className="mt-3 text-sm text-text-secondary">
                      {category.description}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
