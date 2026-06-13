"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { scrollToSection } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/** Premium call-to-action banner section */
export function CTASection() {
  return (
    <section className="section-padding" aria-label="Call to Action">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-accent-gradient opacity-90" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

          {/* Floating orbs */}
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative z-10 px-8 py-16 text-center sm:px-16 sm:py-20">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
            >
              <Zap size={32} className="text-white" />
            </motion.div>

            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Ready to Transform Your Life?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Join thousands of members who have already unlocked their potential.
              Start with a free trial session today.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-background hover:bg-white/90"
                onClick={() => scrollToSection("booking")}
              >
                Book Free Trial
                <ArrowRight size={20} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:border-white hover:bg-white/10"
                onClick={() => scrollToSection("pricing")}
              >
                View Membership Plans
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
