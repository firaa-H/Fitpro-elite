"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { membershipPlans } from "@/data/site-data";
import { scrollToSection } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { itemVariants, ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

/** Membership pricing cards with popular badge */
export function PricingSection() {
  return (
    <section
      id="pricing"
      className="section-padding relative overflow-hidden"
      aria-label="Membership Plans"
    >
      <div className="orb absolute left-0 bottom-0 h-80 w-80 bg-accent/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Membership"
          title="Choose Your Elite Plan"
          subtitle="Flexible membership options designed to match your commitment level and fitness ambitions."
        />

        <ScrollReveal stagger className="grid gap-8 lg:grid-cols-3">
          {membershipPlans.map((plan) => (
            <motion.div key={plan.id} variants={itemVariants}>
              <GlassCard
                gradient={plan.popular}
                className={cn(
                  "relative h-full p-8",
                  plan.popular && "ring-2 ring-accent/30"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-gradient px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-glow">
                      <Sparkles size={12} />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-display text-2xl font-bold">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-8">
                  <span className="font-display text-5xl font-bold">
                    ${plan.price}
                  </span>
                  <span className="text-text-secondary">{plan.period}</span>
                </div>

                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-text-secondary"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.popular ? "primary" : "secondary"}
                  className="w-full"
                  onClick={() => scrollToSection("booking")}
                >
                  Get Started
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
