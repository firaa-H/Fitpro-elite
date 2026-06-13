"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { navLinks } from "@/data/site-data";
import { scrollToSection } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** Sticky glassmorphism navigation bar */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const id = href.replace("#", "");
    scrollToSection(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 2.2 }}
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
          isScrolled
            ? "border-b border-white/5 bg-background/80 py-3 backdrop-blur-xl"
            : "bg-transparent py-5"
        )}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="font-display text-xl font-bold tracking-tight sm:text-2xl"
          >
            Fit<span className="gradient-text">Pro</span> Elite
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-text-secondary transition-colors hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="glass-panel flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:border-accent/30"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun size={18} className="text-accent" />
              ) : (
                <Moon size={18} className="text-accent" />
              )}
            </button>

            <Button
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => handleNavClick("#pricing")}
            >
              Join Now
            </Button>

            <button
              onClick={() => setIsMobileOpen(true)}
              className="glass-panel flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
              aria-label="Open menu"
              aria-expanded={isMobileOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-background/90 backdrop-blur-xl"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-secondary/95 p-6 backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold">
                  Fit<span className="gradient-text">Pro</span>
                </span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="glass-panel flex h-10 w-10 items-center justify-center rounded-xl"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-12 flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNavClick(link.href)}
                    className="rounded-xl px-4 py-3 text-left text-lg font-medium text-text-secondary transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              <div className="mt-auto space-y-3">
                <Button
                  className="w-full"
                  onClick={() => handleNavClick("#pricing")}
                >
                  Start Membership
                </Button>
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => handleNavClick("#booking")}
                >
                  Book Free Trial
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
