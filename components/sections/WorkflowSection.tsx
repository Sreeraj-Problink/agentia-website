"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Check,
  MessageSquare,
  MapPin,
  CalendarCheck,
  CreditCard,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const benefits = [
  {
    title: "Fewer places to check",
    description: "One dashboard replaces spreadsheets, chat threads and loose notes.",
  },
  {
    title: "Enter it once",
    description: "A customer's details follow them from enquiry to booking to payment.",
  },
  {
    title: "Everyone sees the same record",
    description: "No more asking which version is current.",
  },
];

const withAgentiaSteps = [
  {
    icon: MessageSquare,
    title: "Enquiry received",
    detail: "Opens in the CRM inbox.",
  },
  {
    icon: MapPin,
    title: "Itinerary built",
    detail: "Started from the same conversation.",
  },
  {
    icon: CalendarCheck,
    title: "Booking confirmed",
    detail: "Linked to the customer and agent.",
  },
  {
    icon: CreditCard,
    title: "Payment received",
    detail: "Shows in payments and accounting.",
  },
];

const withoutAgentiaSteps = [
  {
    icon: MessageSquare,
    title: "Enquiry in WhatsApp / Email",
    detail: "Manually copied into a spreadsheet.",
  },
  {
    icon: MapPin,
    title: "Itinerary built in Docs",
    detail: "Customer details retyped from scratch.",
  },
  {
    icon: CalendarCheck,
    title: "Booking tracked separately",
    detail: "Agent updates lost in chat threads.",
  },
  {
    icon: CreditCard,
    title: "Payment reconciled manually",
    detail: "Invoices checked against bank statements.",
  },
];

export function WorkflowSection() {
  const [mode, setMode] = useState<"with" | "without">("with");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F5F8FD] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <SectionHeader
              label="DAILY OPERATIONS"
              title={
                <>
                  Less switching.
                  <br />
                  Less retyping.
                  <br />
                  More done.
                </>
              }
              description="Scattered tools mean the same details get entered again and again. Agentia keeps the work in one thread, from the first enquiry to the final payment."
            />

            <ul className="mt-8 space-y-5">
              {benefits.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#2D60FF]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0B1330]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#4B5675]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col items-center h-full"
          >
            {/* Top Two-Option Toggle */}
            <div className="mb-5 inline-flex items-center rounded-xl border border-[#E3E8F3] bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setMode("without")}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  mode === "without"
                    ? "bg-[#2D60FF] text-white shadow-sm"
                    : "text-[#4B5675] hover:text-[#0B1330]"
                }`}
              >
                Without Agentia
              </button>
              <button
                type="button"
                onClick={() => setMode("with")}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  mode === "with"
                    ? "bg-[#2D60FF] text-white shadow-sm"
                    : "text-[#4B5675] hover:text-[#0B1330]"
                }`}
              >
                With Agentia
              </button>
            </div>

            {/* White Rounded Workflow Card Container */}
            <div className="relative w-full max-w-xl flex-1 flex flex-col">
              <AnimatePresence mode="popLayout" initial={false}>
              {mode === "with" ? (
                <motion.div
                  key="with-agentia"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="w-full max-w-xl flex-1 flex flex-col justify-center rounded-3xl border border-[#E3E8F3] bg-white p-6 sm:p-8 shadow-[0_20px_60px_-15px_rgba(11,19,48,0.08)]"
                >
                  <div className="relative space-y-4">
                    {/* Vertical Connecting Line */}
                    <div
                      className="pointer-events-none absolute left-[27px] top-6 bottom-6 w-[1.5px] bg-[#2D60FF]/30"
                      aria-hidden="true"
                    />

                    {withAgentiaSteps.map((step) => {
                      const Icon = step.icon;
                      return (
                        <div
                          key={step.title}
                          className="relative z-10 flex items-center justify-between gap-3 rounded-2xl border border-[#E3E8F3] bg-white px-4 py-3.5 shadow-[0_2px_10px_-4px_rgba(11,19,48,0.05)]"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2D60FF]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-semibold text-[#0B1330] truncate">
                                {step.title}
                              </p>
                              <p className="text-[11px] sm:text-xs text-[#4B5675] truncate">
                                {step.detail}
                              </p>
                            </div>
                          </div>

                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="without-agentia"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="relative w-full max-w-xl flex-1 min-h-[340px] rounded-3xl border border-[#E3E8F3] bg-white shadow-[0_24px_60px_-12px_rgba(45,96,255,0.16)] overflow-hidden"
                >
                  {/* Animated Subtle Diagonal Stripe Background (GPU-composited) */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { x: [0, 22.6], y: [0, 22.6] }
                    }
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    className="pointer-events-none absolute -inset-12 opacity-70 will-change-transform"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, #f8fafc, #f8fafc 8px, #ffffff 8px, #ffffff 16px)",
                    }}
                  />
                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, y: [0, -7, 0], rotate: [-6, -4, -6] }
                    }
                    transition={{
                      opacity: { duration: 0.3 },
                      y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="absolute top-[18%] left-[12%] rounded-xl border border-dotted border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0B1330] shadow-xs will-change-transform"
                  >
                    Spreadsheets
                  </motion.span>

                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, y: [0, 8, 0], rotate: [5, 7, 5] }
                    }
                    transition={{
                      opacity: { duration: 0.3, delay: 0.05 },
                      y: { duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
                      rotate: { duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
                    }}
                    className="absolute top-[24%] right-[12%] rounded-xl border border-dotted border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0B1330] shadow-xs will-change-transform"
                  >
                    Chat threads
                  </motion.span>

                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, x: [0, 6, 0], y: [0, -6, 0], rotate: [3, 1, 3] }
                    }
                    transition={{
                      opacity: { duration: 0.3, delay: 0.1 },
                      x: { duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                      y: { duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                      rotate: { duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                    }}
                    className="absolute top-[46%] left-[28%] rounded-xl border border-dotted border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0B1330] shadow-xs will-change-transform"
                  >
                    Paper notes
                  </motion.span>

                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, y: [0, 7, 0], rotate: [-5, -7, -5] }
                    }
                    transition={{
                      opacity: { duration: 0.3, delay: 0.15 },
                      y: { duration: 4.9, repeat: Infinity, ease: "easeInOut", delay: 0.2 },
                      rotate: { duration: 4.9, repeat: Infinity, ease: "easeInOut", delay: 0.2 },
                    }}
                    className="absolute bottom-[18%] left-[12%] rounded-xl border border-dotted border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0B1330] shadow-xs will-change-transform"
                  >
                    Calendars
                  </motion.span>

                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, x: [0, -6, 0], y: [0, -6, 0], rotate: [-4, -2, -4] }
                    }
                    transition={{
                      opacity: { duration: 0.3, delay: 0.2 },
                      x: { duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                      y: { duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                      rotate: { duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                    }}
                    className="absolute bottom-[22%] right-[12%] rounded-xl border border-dotted border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0B1330] shadow-xs will-change-transform"
                  >
                    Separate invoices
                  </motion.span>
                </motion.div>
              )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
