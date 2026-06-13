"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin, Youtube } from "lucide-react";
import { trainers } from "@/data/site-data";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { itemVariants, ScrollReveal } from "@/components/ui/ScrollReveal";

const socialIconMap: Record<string, React.ElementType> = {
  instagram: Instagram,
  twitter: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
};

/** Trainer profiles with glass cards and expertise tags */
export function TrainersSection() {
  return (
    <section
      id="trainers"
      className="section-padding bg-secondary/30"
      aria-label="Our Trainers"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Expert Coaches"
          title="Meet Our Elite Trainers"
          subtitle="World-class certified professionals dedicated to helping you achieve extraordinary results."
        />

        <ScrollReveal stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <motion.div key={trainer.id} variants={itemVariants}>
              <GlassCard gradient className="group overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={`${trainer.name} - ${trainer.role}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="font-display text-lg font-bold">
                    {trainer.name}
                  </h3>
                  <p className="text-sm text-accent">{trainer.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {trainer.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {trainer.expertise.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-3 border-t border-white/5 pt-4">
                    {trainer.social.map(({ platform, url }) => {
                      const Icon = socialIconMap[platform] || Instagram;
                      return (
                        <a
                          key={platform}
                          href={url}
                          aria-label={`${trainer.name} on ${platform}`}
                          className="text-text-secondary transition-colors hover:text-accent"
                        >
                          <Icon size={18} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
