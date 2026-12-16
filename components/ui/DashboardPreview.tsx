"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  ArrowUpRight,
  Users,
  DollarSign,
  CheckCircle2,
  Clock,
  BarChart3,
  FileText,
  Bell,
  Search,
  Sparkles,
} from "lucide-react";

export function DashboardPreview() {
  return (
    <div className="relative mx-auto mt-12 sm:mt-16 max-w-5xl px-2 sm:px-6 lg:px-8">
      {/* Subtle blue glow behind dashboard */}
      <div
        className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-full bg-gradient-to-b from-blue-100/75 via-blue-50/40 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Main Dashboard Window */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="relative rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white/95 p-3 sm:p-5 shadow-[0_24px_80px_-15px_rgba(15,23,42,0.14)] backdrop-blur"
      >
        {/* Top Browser / App Bar */}
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-1 text-xs text-slate-400 border border-slate-100">
              <Search className="h-3 w-3" />
              <span>Search operations, invoices, clients...</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live Sync
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Bell className="h-3.5 w-3.5" />
            </div>
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-[11px] font-semibold text-white flex items-center justify-center">
              SN
            </div>
          </div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Sidebar (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-1.5 border-r border-slate-100 pr-3">
            {[
              { label: "Overview", active: true, icon: BarChart3 },
              { label: "Operations", active: false, icon: Clock },
              { label: "Invoices", active: false, icon: FileText },
              { label: "Customers", active: false, icon: Users },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium ${
                  item.active
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          {/* Center Main Area */}
          <div className="lg:col-span-10 space-y-4">
            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  label: "Monthly Revenue",
                  value: "$148,290",
                  delta: "+18.4%",
                  icon: DollarSign,
                },
                {
                  label: "Active Clients",
                  value: "1,420",
                  delta: "+12.1%",
                  icon: Users,
                },
                {
                  label: "Tasks Completed",
                  value: "94.8%",
                  delta: "+4.3%",
                  icon: CheckCircle2,
                },
                {
                  label: "Avg. Response",
                  value: "1.4h",
                  delta: "-22%",
                  icon: Clock,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/60 p-3"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span>{kpi.label}</span>
                    <kpi.icon className="h-3.5 w-3.5 text-blue-500" />
                  </div>
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-base sm:text-lg font-bold text-slate-900">
                      {kpi.value}
                    </span>
                    <span className="inline-flex items-center text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                      {kpi.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chart + Recent Activity */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Revenue Trend Chart */}
              <div className="md:col-span-7 rounded-xl border border-slate-100 bg-white p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Revenue & Operations Velocity
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Last 12 months performance
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-medium text-blue-600">
                    <TrendingUp className="h-3 w-3" />
                    +24.8%
                  </span>
                </div>
                <div className="h-36 sm:h-40 w-full flex items-end gap-2 pt-4">
                  {[38, 48, 44, 60, 56, 72, 68, 82, 76, 88, 84, 96].map(
                    (height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center gap-1"
                      >
                        <div
                          className={`w-full rounded-t-md transition-all ${
                            idx >= 9
                              ? "bg-gradient-to-t from-blue-600 to-blue-400"
                              : "bg-blue-100"
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    )
                  )}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Dec</span>
                </div>
              </div>

              {/* Recent Operations Table */}
              <div className="md:col-span-5 rounded-xl border border-slate-100 bg-white p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-slate-900">
                    Active Workflows
                  </p>
                  <span className="text-[11px] font-medium text-blue-600 flex items-center gap-0.5">
                    View all <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <div className="space-y-2.5">
                  {[
                    {
                      name: "Q4 Client Onboarding",
                      status: "Completed",
                      color: "bg-emerald-50 text-emerald-700",
                    },
                    {
                      name: "Invoice #INV-2048",
                      status: "Paid",
                      color: "bg-blue-50 text-blue-700",
                    },
                    {
                      name: "Vendor Contract Sync",
                      status: "In Review",
                      color: "bg-amber-50 text-amber-700",
                    },
                    {
                      name: "Payroll Automation",
                      status: "Scheduled",
                      color: "bg-slate-100 text-slate-600",
                    },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between rounded-lg border border-slate-100/80 bg-slate-50/50 px-3 py-2"
                    >
                      <span className="text-xs font-medium text-slate-700 truncate pr-2">
                        {row.name}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${row.color}`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Top-Left Floating Analytics Card (Desktop) */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="hidden lg:block absolute -left-6 top-10 w-56 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_18px_45px_-10px_rgba(15,23,42,0.16)]"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-slate-700">
            Team Utilization
          </span>
          <span className="text-[11px] font-bold text-blue-600">92%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-blue-500 to-blue-600" />
        </div>
        <p className="mt-2 text-[10px] text-slate-400">
          18 of 20 active sprints on track
        </p>
      </motion.div>

      {/* Top-Right Floating Invoice Card (Desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="hidden lg:block absolute -right-6 top-12 w-56 rounded-2xl border border-blue-100 bg-white p-3.5 shadow-[0_18px_45px_-10px_rgba(37,99,235,0.18)]"
      >
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-semibold text-slate-700">
            Monthly Recurring
          </span>
          <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600">
            <TrendingUp className="h-3 w-3" /> +14%
          </span>
        </div>
        <p className="text-lg font-bold text-slate-900">$84,920</p>
        <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400">
          <Sparkles className="h-3 w-3 text-blue-500" />
          <span>98.4% collection rate</span>
        </div>
      </motion.div>

      {/* Bottom-Left Floating Client Activity Card (Desktop) */}
      <motion.div
        initial={{ opacity: 0, x: -16, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="hidden lg:block absolute -left-4 -bottom-5 w-60 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_18px_45px_-10px_rgba(15,23,42,0.16)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-900">
              New Client Onboarded
            </p>
            <p className="text-[10px] text-slate-400">
              Northstar Labs • 2 mins ago
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bottom-Right Floating Notification Card (Desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="hidden lg:block absolute -right-4 -bottom-5 w-60 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_18px_45px_-10px_rgba(15,23,42,0.16)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-900">
              Auto-reconciled
            </p>
            <p className="text-[10px] text-slate-400">
              142 transactions matched today
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
