"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

/** Consistent section header with scroll reveal animation */
export function SectionHeader({
  label,
  title,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={centered ? "mx-auto mb-16 max-w-3xl text-center" : "mb-16"}
    >
      <span className="section-label">{label}</span>
      <h2 className="section-title text-balance">{title}</h2>
      {subtitle && (
        <p className="section-subtitle mx-auto text-balance">{subtitle}</p>
      )}
    </motion.div>
  );
}
