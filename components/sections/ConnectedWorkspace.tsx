"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Calendar,
  MapPin,
  BarChart3,
  CreditCard,
  Users,
  Wallet,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface WorkspaceModule {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  position: string;
  description: string;
}

const workspaceModules: WorkspaceModule[] = [
  {
    id: "bookings",
    name: "Bookings",
    icon: Calendar,
    position: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
    description:
      "Capture enquiries, confirm reservations, and sync availability across every channel in real time without manual spreadsheets.",
  },
  {
    id: "itinerary",
    name: "Itinerary",
    icon: MapPin,
    position: "top-1/4 right-0 translate-x-1/2 -translate-y-1/2",
    description:
      "Build day-by-day travel itineraries, attach supplier confirmations, and share live client-ready schedules in one click.",
  },
  {
    id: "sales",
    name: "Sales",
    icon: BarChart3,
    position: "bottom-1/4 right-0 translate-x-1/2 translate-y-1/2",
    description:
      "Track pipeline velocity, conversion rates, and revenue forecasts across every team member and partner agency.",
  },
  {
    id: "payments",
    name: "Payments",
    icon: CreditCard,
    position: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    description:
      "Accept multi-currency payments, automate deposit reminders, and reconcile every transaction automatically.",
  },
  {
    id: "customers",
    name: "Customers",
    icon: Users,
    position: "bottom-1/4 left-0 -translate-x-1/2 translate-y-1/2",
    description:
      "Keep every client profile, preference, message history, and past booking organized in one shared record.",
  },
  {
    id: "accounting",
    name: "Accounting",
    icon: Wallet,
    position: "top-1/4 left-0 -translate-x-1/2 -translate-y-1/2",
    description:
      "Automate your entire financial workflow. From instant invoicing to multi-currency supplier settlements. Keep every payment in sync and your business moving forward.",
  },
];

export function ConnectedWorkspace() {
  const [activeId, setActiveId] = useState<string>("accounting");
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const activeModule =
    workspaceModules.find((m) => m.id === activeId) ?? workspaceModules[5];

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = workspaceModules.findIndex((m) => m.id === prev);
        const nextIdx = (idx + 1) % workspaceModules.length;
        return workspaceModules[nextIdx].id;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion, activeId]);

  return (
    <section id="workspace" className="bg-white py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeader
          align="center"
          label="ONE CONNECTED SYSTEM"
          title="One business, one connected workspace"
          description="A customer enquires, a booking is made, a payment comes in and the books update. In Agantia these are one flow, not six tools."
          className="mx-auto lg:max-w-[730px] mb-14 sm:mb-20"
        />

        {/* Circular Integration Diagram */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mx-auto my-12 sm:my-16 flex h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] items-center justify-center"
        >
          {/* Thin Connecting Lines from Center to All 6 Modules */}
          <svg
            viewBox="0 0 400 400"
            className="pointer-events-none absolute inset-0 h-full w-full text-slate-200"
            aria-hidden="true"
          >
            <line x1="200" y1="200" x2="200" y2="0" stroke="currentColor" strokeWidth="1.25" />
            <line x1="200" y1="200" x2="400" y2="100" stroke="currentColor" strokeWidth="1.25" />
            <line x1="200" y1="200" x2="400" y2="300" stroke="currentColor" strokeWidth="1.25" />
            <line x1="200" y1="200" x2="200" y2="400" stroke="currentColor" strokeWidth="1.25" />
            <line x1="200" y1="200" x2="0" y2="300" stroke="currentColor" strokeWidth="1.25" />
            <line x1="200" y1="200" x2="0" y2="100" stroke="currentColor" strokeWidth="1.25" />
          </svg>

          {/* Circular Dashed Cyan Orbit Line */}
          <div className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#10C8E0]/80 drop-shadow-[0_0_6px_rgba(16,200,224,0.35)] animate-[spin_40s_linear_infinite] motion-reduce:animate-none" />

          {/* Subtle Blue Glow Behind Center */}
          <div className="pointer-events-none absolute h-36 w-36 sm:h-48 sm:w-48 rounded-full bg-blue-100/60 blur-2xl" />

          {/* Two Concentric Expanding Ripple Circles */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { scale: [1, 2.1], opacity: [0.32, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute z-0 h-24 w-24 sm:h-32 sm:w-32 rounded-full border border-[#10C8E0]/45 bg-[#10C8E0]/15 shadow-[0_0_16px_rgba(16,200,224,0.2)]"
            aria-hidden="true"
          />
          <motion.div
            animate={shouldReduceMotion ? undefined : { scale: [1, 2.1], opacity: [0.32, 0] }}
            transition={{ duration: 5, delay: 2.5, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute z-0 h-24 w-24 sm:h-32 sm:w-32 rounded-full border border-[#2D60FF]/40 bg-[#2D60FF]/15 shadow-[0_0_16px_rgba(45,96,255,0.2)]"
            aria-hidden="true"
          />

          {/* Center Agantia Hub */}
          <div className="relative z-10 flex h-24 w-24 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-white border border-blue-100/80 shadow-[0_20px_50px_-12px_rgba(37,99,235,0.22)] p-3 sm:p-4">
            <Image
              src="/images/logo-2.png"
              alt="Agentia"
              width={120}
              height={40}
              className="h-auto w-16 sm:w-24 object-contain"
            />
          </div>

          {/* 6 Orbiting Interactive Modules */}
          {workspaceModules.map((mod) => {
            const isActive = mod.id === activeId;
            const Icon = mod.icon;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                aria-pressed={isActive}
                className={`absolute ${mod.position} z-10 flex flex-col items-center group cursor-pointer focus-visible:outline-none`}
              >
                <div
                  className={`flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-2xl transition-all duration-500 ${
                    isActive
                      ? "bg-[linear-gradient(120deg,#10C8E0_0%,#2D60FF_100%)] text-white shadow-lg shadow-blue-500/30 scale-105"
                      : "bg-white border border-slate-200/90 text-[#2D60FF] shadow-md shadow-slate-900/5 group-hover:border-blue-300 group-hover:scale-105"
                  }`}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span
                  className={`mt-1.5 rounded-full px-2 py-0.5 text-[11px] sm:text-xs transition-colors ${
                    isActive
                      ? "font-bold text-[#0B1330]"
                      : "font-medium text-slate-500 group-hover:text-slate-800"
                  }`}
                >
                  {mod.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Description Below Diagram */}
        <div className="mx-auto mt-14 sm:mt-16 max-w-xl min-h-[96px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-base sm:text-lg font-bold text-[#0B1330]">
                {activeModule.name}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4B5675]">
                {activeModule.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
