"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  BarChart3,
  LayoutGrid,
  Workflow,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

const growthCards = [
  {
    icon: Eye,
    title: "Multi-Entity & Branch Support",
    description: "Manage multiple subsidiaries, currencies, and tax rules from one login.",
  },
  {
    icon: BarChart3,
    title: "Granular Role Permissions",
    description: "Control exactly who can view financials, approve payouts, or edit workflows.",
  },
  {
    icon: LayoutGrid,
    title: "Global Payments & Compliance",
    description: "Accept payments in 135+ currencies with automated tax calculation.",
  },
  {
    icon: Workflow,
    title: "Custom API & Webhooks",
    description: "Extend Agentia with your internal tools using our developer-first REST API.",
  },
  {
    icon: Users,
    title: "Dedicated Onboarding Specialist",
    description: "Migrate data and train your team in days with white-glove support.",
  },
];

export function GrowthSection() {
  return (
    <section className="bg-[#f3f7ff] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <SectionHeader
              label="GROWTH"
              title="Built to grow with your business."
              description="Whether you're a 10-person studio or a 500-person enterprise, Agentia adapts to your structure without forcing painful migrations."
            />
            <div className="mt-7">
              <a href="https://staging.agantia.com/login" className="inline-block">
                <Button
                  variant="secondary"
                  size="lg"
                  className="!rounded-[12px] !bg-white hover:!bg-slate-50 !border !border-[#E5E7EB] !text-[#101936] !font-semibold h-[48px] px-5 shadow-[0_4px_14px_-2px_rgba(16,25,54,0.08)] hover:shadow-[0_6px_18px_-2px_rgba(16,25,54,0.12)] transition-all duration-200"
                >
                  Explore Enterprise
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right Side: Vertically Stacked Feature Cards */}
          <div className="lg:col-span-7 space-y-3.5">
            {growthCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ x: 4 }}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs hover:border-blue-200 hover:shadow-md hover:shadow-blue-500/5 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(120deg,#10C8E0_0%,#2D60FF_100%)] text-white shadow-sm shadow-blue-500/20">
                    <card.icon className="h-6 w-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                      {card.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-blue-600 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
