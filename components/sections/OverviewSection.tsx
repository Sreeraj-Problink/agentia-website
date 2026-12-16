"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, PieChart, Layers, Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const overviewPoints = [
  {
    icon: BarChart3,
    title: "Executive KPI Summaries",
    description: "Track revenue, burn rate, and margins in a clean daily digest.",
  },
  {
    icon: PieChart,
    title: "Departmental Drill-Downs",
    description: "Click any metric to inspect underlying invoices, hours, and tasks.",
  },
  {
    icon: Layers,
    title: "Custom Board Views",
    description: "Save filtered views for finance, leadership, and project managers.",
  },
];

export function OverviewSection() {
  return (
    <section className="bg-white py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <SectionHeader
              label="Business Intelligence"
              title={
                <>
                  Clear at a glance.
                  <br />
                  Complete when you need detail.
                </>
              }
              description="High-level clarity for leadership, paired with granular audit trails for operations and finance teams."
            />

            <div className="mt-8 space-y-5">
              {overviewPoints.map((point) => (
                <div key={point.title} className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <point.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {point.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-500">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Overlapping Dashboard Preview Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 relative"
          >
            {/* Back Card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.1)]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Net Operating Margin
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                    34.8%
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  +6.2% YoY
                </span>
              </div>

              {/* Mini Progress Bars */}
              <div className="space-y-3">
                {[
                  { label: "Consulting & Retainers", pct: 78, color: "bg-blue-600" },
                  { label: "Managed Services", pct: 62, color: "bg-blue-400" },
                  { label: "Software & Licensing", pct: 45, color: "bg-sky-300" },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700">{bar.label}</span>
                      <span className="font-semibold text-slate-900">{bar.pct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${bar.color}`}
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overlapping Front Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-6 sm:w-72 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-600 to-blue-700 p-5 text-white shadow-[0_20px_45px_-10px_rgba(37,99,235,0.4)]">
              <p className="text-xs font-medium text-blue-100">
                Cash Flow Forecast
              </p>
              <p className="mt-1 text-2xl font-bold">$284,500</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-blue-100">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/20">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span>98% invoices on schedule</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
