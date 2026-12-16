"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Layers, LayoutGrid, BarChart3, SlidersHorizontal } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const overviewPoints = [
  {
    icon: Layers,
    title: "Organized information",
    description:
      "Profiles, ratings and booking history gathered on one agent page.",
    active: true,
  },
  {
    icon: LayoutGrid,
    title: "Clear data presentation",
    description:
      "Tables and cards with status shown in colour, not buried in columns.",
    active: false,
  },
  {
    icon: BarChart3,
    title: "Business insights",
    description:
      "Totals and monthly charts that show where the business stands.",
    active: false,
  },
  {
    icon: SlidersHorizontal,
    title: "Centralized control",
    description:
      "One place to manage the team, the partners and the money.",
    active: false,
  },
];

export function OverviewSection() {
  return (
    <section className="bg-white py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <SectionHeader
              label="THE DASHBOARD"
              title={
                <>
                  Clear at a glance.
                  <br />
                  Complete when you need detail.
                </>
              }
              description="Summaries sit on top, the detail sits right below, and the whole platform is one click away in the sidebar."
            />

            <div className="mt-8 divide-y divide-slate-100">
              {overviewPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        point.active
                          ? "bg-[#2D60FF] text-white shadow-sm shadow-blue-500/25"
                          : "bg-blue-50 text-[#2D60FF]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B1330]">
                        {point.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#4B5675]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side: Overlapping Dashboard Images */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 relative pb-0 sm:pb-10 group"
          >
            {/* Main Image: Agent Onboarding / Add New Agent */}
            <div className="relative z-10 ml-auto w-full sm:w-[86%] will-change-transform transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-[1.5%] group-hover:-translate-y-[1.5%]">
              <Image
                src="/images/dashboard-onboarding.webp"
                alt="Agentia Add New Agent onboarding screen"
                width={920}
                height={640}
                className="h-auto w-full rounded-2xl object-contain drop-shadow-[0_24px_48px_rgba(11,19,48,0.12)]"
              />
            </div>

            {/* Secondary Image: Agents Listing Dashboard (Overlapping Bottom-Left) */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-0 z-20 w-full sm:w-[56%] will-change-transform transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-x-[3%] group-hover:translate-y-[3%]">
              <Image
                src="/images/dashboard-agents.webp"
                alt="Agentia Agents listing dashboard"
                width={640}
                height={440}
                className="h-auto w-full rounded-2xl object-contain drop-shadow-[0_24px_48px_rgba(11,19,48,0.16)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
