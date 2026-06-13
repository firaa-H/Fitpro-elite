"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { isValidEmail, isValidPhone } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import type { BookingFormData, FormErrors } from "@/types";

/** Online booking form with validation and success state */
export function BookingSection() {
  const [form, setForm] = useState<BookingFormData>({
    name: "",
    email: "",
    phone: "",
    goal: "",
    preferredTime: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!isValidPhone(form.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!form.goal) newErrors.goal = "Please select a training goal";
    if (!form.preferredTime)
      newErrors.preferredTime = "Please select a preferred time";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const updateField = (field: keyof BookingFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="booking"
      className="section-padding relative overflow-hidden"
      aria-label="Book a Session"
    >
      <div className="orb absolute left-0 top-0 h-80 w-80 bg-accent/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Get Started"
          title="Book Your Free Trial"
          subtitle="Take the first step towards your transformation. Schedule a complimentary session with our elite coaches."
        />

        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <GlassCard hover={false} className="p-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <CheckCircle
                      size={64}
                      className="mx-auto text-green-400"
                    />
                  </motion.div>
                  <h3 className="mt-6 font-display text-2xl font-bold">
                    Booking Confirmed!
                  </h3>
                  <p className="mt-3 text-text-secondary">
                    Thank you, {form.name}! We&apos;ll contact you at{" "}
                    {form.email} to confirm your free trial session.
                  </p>
                  <Button
                    variant="secondary"
                    className="mt-8"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        goal: "",
                        preferredTime: "",
                      });
                    }}
                  >
                    Book Another Session
                  </Button>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <GlassCard hover={false} className="p-8 sm:p-10">
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Input
                        label="Full Name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        error={errors.name}
                        required
                      />
                      <Input
                        label="Email Address"
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        error={errors.email}
                        required
                      />
                      <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        error={errors.phone}
                        required
                      />
                      <Select
                        label="Training Goal"
                        value={form.goal}
                        onChange={(e) => updateField("goal", e.target.value)}
                        error={errors.goal}
                        options={[
                          { value: "", label: "Select a goal" },
                          { value: "muscle-gain", label: "Muscle Gain" },
                          { value: "fat-loss", label: "Fat Loss" },
                          { value: "strength", label: "Strength Training" },
                          { value: "endurance", label: "Endurance" },
                          { value: "general", label: "General Fitness" },
                        ]}
                      />
                    </div>

                    <div className="mt-6">
                      <Select
                        label="Preferred Time"
                        value={form.preferredTime}
                        onChange={(e) =>
                          updateField("preferredTime", e.target.value)
                        }
                        error={errors.preferredTime}
                        options={[
                          { value: "", label: "Select preferred time" },
                          { value: "morning", label: "Morning (6AM - 10AM)" },
                          {
                            value: "midday",
                            label: "Midday (10AM - 2PM)",
                          },
                          {
                            value: "afternoon",
                            label: "Afternoon (2PM - 6PM)",
                          },
                          { value: "evening", label: "Evening (6PM - 10PM)" },
                        ]}
                      />
                    </div>

                    <Button type="submit" className="mt-8 w-full" size="lg">
                      <Send size={18} />
                      Book Free Trial Session
                    </Button>
                  </form>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
