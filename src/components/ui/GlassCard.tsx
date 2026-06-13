"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  hover?: boolean;
  gradient?: boolean;
  className?: string;
}

/** Reusable glassmorphism card with optional hover and gradient border */
export function GlassCard({
  children,
  hover = true,
  gradient = false,
  className,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        hover ? "glass-panel-hover" : "glass-panel",
        gradient && "gradient-border",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
