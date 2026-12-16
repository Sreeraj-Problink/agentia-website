"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FinalCTA() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#e8f0fe] via-[#eff5ff] to-[#dbeafe] px-6 pt-14 sm:px-12 sm:pt-16 text-center border border-blue-100"
        >
          <div className="mx-auto max-w-3xl">
            <SectionHeader
              align="center"
              title="Ready to take your business operations to the next level?"
              description="Join thousands of teams running calmer, faster, and more profitable operations with Agentia."
            />
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Schedule a Demo
              </Button>
            </div>
          </div>

          {/* Bottom Dashboard Preview Snippet */}
          <div className="mx-auto mt-12 max-w-4xl rounded-t-2xl border border-b-0 border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_-10px_40px_-15px_rgba(37,99,235,0.18)] text-left">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-semibold text-slate-700">
                  Agentia Workspace — Executive View
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                All Systems Synced
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <p className="text-[11px] text-slate-500">Quarterly Revenue</p>
                <p className="mt-1 text-lg font-bold text-slate-900">$412,800</p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                  <TrendingUp className="h-3 w-3" /> +21.4% vs last quarter
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <p className="text-[11px] text-slate-500">On-Time Delivery</p>
                <p className="mt-1 text-lg font-bold text-slate-900">97.2%</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Across 34 active client projects
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <p className="text-[11px] text-slate-500">Automated Hours Saved</p>
                <p className="mt-1 text-lg font-bold text-blue-600">184 hrs</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Saved this month via playbooks
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
