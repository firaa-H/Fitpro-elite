"use client";

import { heroStats } from "@/data/site-data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Animated statistics showcase section */
export function StatisticsSection() {
  return (
    <section
      id="statistics"
      className="section-padding relative overflow-hidden"
      aria-label="Statistics"
    >
      <div className="orb absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 bg-accent/5" />
      <div className="orb absolute right-0 top-0 h-64 w-64 bg-purple-500/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="By The Numbers"
          title="Trusted by Thousands Worldwide"
          subtitle="Join a community of elite athletes and fitness enthusiasts who have transformed their lives with FitPro Elite."
        />

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {heroStats.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-2xl p-8">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
