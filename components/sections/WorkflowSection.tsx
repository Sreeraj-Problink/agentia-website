"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const benefits = [
  "Automatic task handoffs between sales, ops, and finance",
  "Zero duplicate data entry across proposals and invoices",
  "Instant notifications when approvals or milestones complete",
];

const workflowSteps = [
  {
    title: "Proposal Signed by Client",
    time: "Just now",
    detail: "Contract #CN-8842 approved",
    status: "Done",
  },
  {
    title: "Project Workspace Created",
    time: "2s later",
    detail: "12 tasks assigned to Delivery Team",
    status: "Done",
  },
  {
    title: "Deposit Invoice Sent",
    time: "4s later",
    detail: "$6,500 invoice delivered via Stripe",
    status: "Done",
  },
  {
    title: "Kickoff Call Scheduled",
    time: "6s later",
    detail: "Calendar invite sent to 4 attendees",
    status: "Done",
  },
];

export function WorkflowSection() {
  return (
    <section className="bg-[#f3f7ff] py-20 sm:py-28">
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
              label="Workflow Automation"
              title={
                <>
                  Less switching.
                  <br />
                  Less retyping.
                  <br />
                  <span className="text-blue-600">More doing.</span>
                </>
              }
              description="Build repeatable operational playbooks that run in the background, freeing your team to focus on high-impact client work."
            />

            <ul className="mt-6 space-y-3">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Side: Floating Workflow Management Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-blue-100 bg-white p-5 sm:p-7 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Client Onboarding Automation
                    </h3>
                    <p className="text-xs text-slate-400">
                      Triggered when deal status = Won
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </div>

              <div className="space-y-3">
                {workflowSteps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 sm:p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900">
                          {step.title}
                        </p>
                        <p className="text-[11px] text-slate-500">{step.detail}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline text-[11px] text-slate-400">
                        {step.time}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-300" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
