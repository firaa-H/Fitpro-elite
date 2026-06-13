"use client";

import {
  Dumbbell,
  Flame,
  TrendingDown,
  Zap,
  Activity,
  UserCheck,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { programs } from "@/data/site-data";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { itemVariants, ScrollReveal } from "@/components/ui/ScrollReveal";

const iconMap: Record<string, React.ElementType> = {
  Dumbbell,
  Flame,
  TrendingDown,
  Zap,
  Activity,
  UserCheck,
};

/** Premium program cards with gradient borders and hover effects */
export function ProgramsSection() {
  return (
    <section
      id="programs"
      className="section-padding relative bg-secondary/30"
      aria-label="Training Programs"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Our Programs"
          title="Elite Training Programs"
          subtitle="Scientifically designed programs tailored to every fitness goal, from beginner to professional athlete."
        />

        <ScrollReveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => {
            const Icon = iconMap[program.icon] || Dumbbell;
            return (
              <motion.div key={program.id} variants={itemVariants}>
                <GlassCard gradient className="group h-full p-6 sm:p-8">
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-gradient shadow-glow">
                      <Icon size={24} className="text-white" />
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-text-secondary transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                    />
                  </div>

                  <h3 className="font-display text-xl font-bold">{program.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {program.description}
                  </p>

                  <div className="mt-6 flex items-center gap-4 border-t border-white/5 pt-4">
                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                      <Clock size={14} className="text-accent" />
                      {program.duration}
                    </div>
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {program.level}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
