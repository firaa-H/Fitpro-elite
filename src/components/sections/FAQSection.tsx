"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqItems } from "@/data/site-data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

/** FAQ accordion with smooth expand/collapse animations */
export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  return (
    <section
      id="faq"
      className="section-padding bg-secondary/30"
      aria-label="Frequently Asked Questions"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          label="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about FitPro Elite membership and services."
        />

        <div className="space-y-4">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="glass-panel overflow-hidden rounded-2xl">
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-white/5"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4 font-display font-semibold">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 transition-colors",
                      isOpen && "bg-accent/20 text-accent"
                    )}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-white/5 px-6 pb-6 pt-2 text-sm leading-relaxed text-text-secondary">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
