"use client";

import { useState } from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { footerLinks } from "@/data/site-data";
import { scrollToSection } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

/** Site footer with newsletter, links, and contact info */
export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const handleLinkClick = (href: string) => {
    if (href.startsWith("#")) {
      scrollToSection(href.replace("#", ""));
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-secondary/50">
      {/* Newsletter banner */}
      <div className="section-padding border-b border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel flex flex-col items-center gap-6 rounded-3xl p-8 sm:flex-row sm:justify-between sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Stay in the <span className="gradient-text">Elite</span> Loop
              </h3>
              <p className="mt-2 text-text-secondary">
                Get training tips, exclusive offers, and member success stories.
              </p>
            </div>
            {subscribed ? (
              <p className="text-accent font-medium">
                Thank you for subscribing!
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex w-full max-w-md gap-3"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  aria-label="Email for newsletter"
                />
                <Button type="submit" size="md">
                  <Send size={18} />
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="section-padding pb-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#hero" className="font-display text-2xl font-bold">
              Fit<span className="gradient-text">Pro</span> Elite
            </a>
            <p className="mt-4 max-w-sm text-text-secondary">
              Premium fitness experience with world-class coaches, cutting-edge
              facilities, and transformative programs designed for elite
              performance.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="glass-panel flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:border-accent/30 hover:text-accent"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h4 className="mb-4 font-display font-semibold">Programs</h4>
            <ul className="space-y-3">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm text-text-secondary transition-colors hover:text-accent"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-text-secondary">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                123 Elite Fitness Blvd, Los Angeles, CA 90001
              </li>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <Phone size={16} className="shrink-0 text-accent" />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <Mail size={16} className="shrink-0 text-accent" />
                hello@fitproelite.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-sm text-text-secondary">
            &copy; {new Date().getFullYear()} FitPro Elite. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.support.slice(2, 4).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-text-secondary transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
