"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/** Premium loading screen with animated logo */
export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.8, duration: 0.4 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
      aria-label="Loading"
      role="status"
    >
      {/* Animated orbs */}
      <div className="orb h-64 w-64 bg-accent/20 -translate-x-20" />
      <div className="orb h-48 w-48 bg-purple-500/20 translate-x-20 translate-y-10" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="mx-auto mb-6 h-16 w-16 rounded-full border-2 border-transparent border-t-accent border-r-purple-500"
        />
        <h1 className="font-display text-3xl font-bold">
          Fit<span className="gradient-text">Pro</span> Elite
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-2 text-sm text-text-secondary"
        >
          Elevating Your Fitness Journey
        </motion.p>
      </motion.div>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-20 h-1 w-48 overflow-hidden rounded-full bg-white/10"
        aria-hidden="true"
      >
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-full rounded-full bg-accent-gradient"
        />
      </motion.div>
    </motion.div>
  );
}
