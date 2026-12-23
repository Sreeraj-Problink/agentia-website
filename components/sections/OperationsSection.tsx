"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CreditCard,
  MessageSquare,
  CalendarCheck,
  Route,
  Users,
  UserPlus,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

function AccountingIcon({ className }: { className?: string }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 21 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 6.5625H16.625V16.1875H3.5V6.5625Z"
        strokeWidth="1.575"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M3.5 7V5.25C3.5 4.78587 3.68437 4.34075 4.01256 4.01256C4.34075 3.68437 4.78587 3.5 5.25 3.5H14V6.5625M13.125 10.5H16.625"
        strokeWidth="1.575"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

interface HighlightBox {
  top: string;
  left: string;
  width: string;
  height: string;
}

interface FloatingLabel {
  text: string;
  positionClass: string;
  dotColor: string;
}

interface ModuleItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  highlights: HighlightBox[];
  floatingLabels: FloatingLabel[];
}

const modules: ModuleItem[] = [
  {
    id: "accounting",
    title: "Accounting",
    description:
      "Keep received, pending and total amounts side by side, with a month-by-month chart of what came in.",
    tags: ["Received", "Pending", "Total amount", "Monthly chart"],
    icon: AccountingIcon,
    image: "/images/payments-crop.png",
    highlights: [
      { top: "3.5%", left: "13.5%", width: "57.5%", height: "12%" },
      { top: "3.5%", left: "72.5%", width: "22%", height: "15%" },
    ],
    floatingLabels: [
      { text: "Received · Pending · Total", positionClass: "-top-5 left-[18%]", dotColor: "bg-[#2D60FF]" },
      { text: "Monthly totals", positionClass: "top-[27%] right-[12%]", dotColor: "bg-[#10C8E0]" },
    ],
  },
  {
    id: "sales",
    title: "Sales & Payment",
    description:
      "Track incoming payments, automated reminders, and settlement timelines in one unified view.",
    tags: ["Invoices", "Auto-reminders", "Payouts", "Reconciliation"],
    icon: CreditCard,
    image: "/images/payments.png",
    highlights: [
      { top: "23%", left: "3%", width: "94%", height: "13%" },
      { top: "40%", left: "3%", width: "94%", height: "52%" },
    ],
    floatingLabels: [
      { text: "Filter by status", positionClass: "-top-4 left-6", dotColor: "bg-[#2D60FF]" },
      { text: "Every payment, one list", positionClass: "-bottom-4 right-6", dotColor: "bg-[#10C8E0]" },
    ],
  },
  {
    id: "crm",
    title: "CRM",
    description:
      "Manage customer profiles, communication history, and follow-ups without losing context.",
    tags: ["Leads", "Contacts", "Activity log", "Follow-ups"],
    icon: MessageSquare,
    image: "/images/enquiries.png",
    highlights: [
      { top: "14%", left: "3%", width: "42%", height: "78%" },
      { top: "14%", left: "47%", width: "50%", height: "78%" },
    ],
    floatingLabels: [
      { text: "Active enquiries", positionClass: "-top-4 left-4", dotColor: "bg-[#2D60FF]" },
      { text: "Follow-up status", positionClass: "-bottom-4 right-6", dotColor: "bg-[#10C8E0]" },
    ],
  },
  {
    id: "booking",
    title: "Booking Management",
    description:
      "Handle reservations, availability, and confirmations across every channel in real time.",
    tags: ["Reservations", "Calendar", "Confirmations", "Status sync"],
    icon: CalendarCheck,
    image: "/images/agent-details.png",
    highlights: [
      { top: "12%", left: "3%", width: "94%", height: "24%" },
      { top: "42%", left: "3%", width: "94%", height: "48%" },
    ],
    floatingLabels: [
      { text: "Credit · Bookings · Sale", positionClass: "-top-4 left-4", dotColor: "bg-[#2D60FF]" },
      { text: "Booking code, package, status", positionClass: "-bottom-4 left-1/2 -translate-x-1/2", dotColor: "bg-[#10C8E0]" },
    ],
  },
  {
    id: "itinerary",
    title: "Itinerary Builder",
    description:
      "Craft day-by-day travel plans and share polished itineraries with clients in seconds.",
    tags: ["Day planner", "Templates", "Client share", "Pricing"],
    icon: Route,
    image: "/images/enquiries.png",
    highlights: [
      { top: "16%", left: "49%", width: "47%", height: "20%" },
      { top: "40%", left: "49%", width: "47%", height: "22%" },
      { top: "66%", left: "49%", width: "47%", height: "22%" },
    ],
    floatingLabels: [
      { text: "Day-by-day schedule", positionClass: "-top-4 right-6", dotColor: "bg-[#2D60FF]" },
      { text: "Client share link", positionClass: "-bottom-4 left-6", dotColor: "bg-[#10C8E0]" },
    ],
  },
  {
    id: "agents",
    title: "Agents & B2B",
    description:
      "Coordinate partner agencies, commission tiers, and B2B bookings from one connected portal.",
    tags: ["Partner portal", "Commissions", "B2B rates", "Statements"],
    icon: Users,
    image: "/images/agents.png",
    highlights: [
      { top: "12%", left: "72%", width: "24%", height: "14%" },
      { top: "32%", left: "3%", width: "94%", height: "58%" },
    ],
    floatingLabels: [
      { text: "Partner agencies", positionClass: "-top-4 left-4", dotColor: "bg-[#2D60FF]" },
      { text: "Commission tiers", positionClass: "-bottom-4 right-6", dotColor: "bg-[#10C8E0]" },
    ],
  },
  {
    id: "onboarding",
    title: "Agent onboarding",
    description:
      "Onboard new agents with guided checklists, document verification, and instant role access.",
    tags: ["Checklists", "KYC docs", "Role access", "Training"],
    icon: UserPlus,
    image: "/images/onboard.png",
    highlights: [
      { top: "14%", left: "4%", width: "92%", height: "22%" },
      { top: "40%", left: "4%", width: "92%", height: "26%" },
      { top: "70%", left: "4%", width: "92%", height: "20%" },
    ],
    floatingLabels: [
      { text: "Upload the contract", positionClass: "-top-4 left-4", dotColor: "bg-[#2D60FF]" },
      { text: "Set margin and settlement", positionClass: "-right-4 top-[45%]", dotColor: "bg-[#10C8E0]" },
      { text: "Send invitation link", positionClass: "-bottom-4 left-1/2 -translate-x-1/2", dotColor: "bg-[#2D60FF]" },
    ],
  },
];

const AUTOPLAY_DURATION_MS = 8000;

export function OperationsSection() {
  const [activeId, setActiveId] = useState<string>("accounting");
  const [selectionKey, setSelectionKey] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(true);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeIndex = modules.findIndex((m) => m.id === activeId);
  const activeModule = modules[activeIndex >= 0 ? activeIndex : 0];

  // Pause autoplay when section is outside the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 8-second autoplay
  useEffect(() => {
    if (isPaused || !isInView || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = modules.findIndex((m) => m.id === prev);
        const nextIdx = (idx + 1) % modules.length;
        return modules[nextIdx].id;
      });
      setSelectionKey((k) => k + 1);
    }, AUTOPLAY_DURATION_MS);

    return () => clearInterval(timer);
  }, [isPaused, isInView, shouldReduceMotion, activeId]);

  const handleSelectModule = (id: string) => {
    setActiveId(id);
    setSelectionKey((k) => k + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="operations"
      className="scroll-mt-20 bg-[#F5F8FD] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="left"
          label="THE PLATFORM"
          title="Everything you need to run your operations smoothly"
          description="Pick a module to see it in the real Agentia dashboard."
          className="max-w-3xl mb-12 sm:mb-16"
        />

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-[422px_1fr] lg:items-start gap-8 lg:gap-10"
        >
          {/* Left Column (Desktop) / Below Preview (Tablet & Mobile) */}
          <div className="order-2 lg:order-1 space-y-2">
            {modules.map((mod) => {
              const isActive = mod.id === activeId;
              const Icon = mod.icon;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  aria-expanded={isActive}
                  className={`w-full text-left transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D60FF] rounded-2xl ${
                    isActive
                      ? "relative overflow-hidden bg-white p-5 shadow-[0_12px_32px_-8px_rgba(11,19,48,0.08)] border border-[#E3E8F3]"
                      : "px-3.5 py-3 hover:bg-white/70"
                  }`}
                >
                  <div
                    className={`flex ${
                      isActive ? "items-start" : "items-center"
                    } gap-3.5`}
                  >
                    <div
                      className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-[linear-gradient(120deg,#10C8E0_0%,#2D60FF_100%)] text-white shadow-sm shadow-blue-500/25"
                          : "bg-slate-100/90 text-[#7C86A5]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm sm:text-base font-semibold transition-colors ${
                          isActive ? "text-[#0B1330]" : "text-[#7C86A5]"
                        }`}
                      >
                        {mod.title}
                      </p>

                      {isActive && (
                        <motion.div
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-2"
                        >
                          <p className="min-h-[3.75rem] sm:min-h-[4.25rem] text-xs sm:text-sm leading-relaxed text-[#4B5675]">
                            {mod.description}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {mod.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-[#2D60FF]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Animated 8s Gradient Progress Indicator */}
                  {isActive && (
                    <div
                      className="absolute bottom-0 inset-x-0 h-[3px] bg-slate-100"
                      aria-hidden="true"
                    >
                      <motion.div
                        key={`${mod.id}-${selectionKey}-${isPaused ? "p" : "r"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused || !isInView || shouldReduceMotion ? 1 : 1 }}
                        transition={
                          isPaused || !isInView || shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: AUTOPLAY_DURATION_MS / 1000, ease: "linear" }
                        }
                        style={{ transformOrigin: "left" }}
                        className="h-full w-full bg-[linear-gradient(120deg,#10C8E0_0%,#2D60FF_100%)]"
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column (Desktop) / First (Tablet & Mobile) – Single Dashboard Preview Panel */}
          <div className="order-1 lg:order-2 relative flex items-center justify-center lg:aspect-[16/10.6] rounded-[24px] border border-[#E3E8F3] bg-gradient-to-br from-[#F1F6FF] to-[#E8F6FA] px-4 py-8 sm:px-6 sm:py-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative w-full"
              >
                <Image
                  src={activeModule.image}
                  alt={`${activeModule.title} dashboard preview`}
                  width={960}
                  height={600}
                  className="h-auto !w-full !max-w-full object-contain"
                />

                {/* Module-Specific Blue Selection Highlights */}
                {activeModule.highlights.map((box, idx) => (
                  <motion.div
                    key={`${activeModule.id}-hl-${idx}`}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 + idx * 0.06, ease: "easeOut" }}
                    style={{
                      top: box.top,
                      left: box.left,
                      width: box.width,
                      height: box.height,
                    }}
                    className="pointer-events-none absolute rounded-[10px] border-2 border-[#315BFF] bg-[#315BFF]/[0.04] shadow-[0_0_0_4px_rgba(49,91,255,0.08)]"
                    aria-hidden="true"
                  />
                ))}

                {/* Module-Specific Floating Labels */}
                {activeModule.floatingLabels.map((label, idx) => (
                  <motion.div
                    key={`${activeModule.id}-lbl-${idx}`}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 + idx * 0.06 }}
                    className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#E3E8F3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B1330] shadow-[0_6px_20px_-4px_rgba(11,19,48,0.08)] absolute ${label.positionClass}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${label.dotColor}`} />
                    <span>{label.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
