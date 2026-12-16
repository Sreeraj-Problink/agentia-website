"use client";

import React from "react";

const row1Modules = [
  "Form Module",
  "Job Card",
  "Blogs",
  "FOC Booking",
  "Tours",
  "Notification",
  "Customers",
  "Agents",
  "Leads",
  "Website Builder",
  "Coupon Report",
  "Invoices",
];

const row2Modules = [
  "Website Builder",
  "Leads",
  "Agents",
  "Customers",
  "Notification",
  "Tours",
  "FOC Booking",
  "Blogs",
  "Job Card",
  "Form Module",
  "Contacts",
  "Offers",
];

function ModulePill({ label }: { label: string }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.05)] select-none">
      {label}
    </span>
  );
}

export function TrustedCompanies() {
  return (
    <section className="border-y border-slate-100 bg-white py-12 sm:py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
          MODULES INSIDE AGENTIA
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl space-y-3.5 overflow-hidden">
        {/* Left & Right Edge Fade Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-white via-white/85 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-white via-white/85 to-transparent"
          aria-hidden="true"
        />

        {/* Row 1: Right to Left (35s) */}
        <div className="marquee-row flex overflow-hidden">
          <div className="animate-marquee-rtl flex w-max shrink-0 items-center gap-3.5 pr-3.5 will-change-transform">
            {row1Modules.map((mod, idx) => (
              <ModulePill key={`r1-a-${idx}-${mod}`} label={mod} />
            ))}
            {row1Modules.map((mod, idx) => (
              <ModulePill key={`r1-b-${idx}-${mod}`} label={mod} />
            ))}
          </div>
        </div>

        {/* Row 2: Left to Right (40s) */}
        <div className="marquee-row flex overflow-hidden">
          <div className="animate-marquee-ltr flex w-max shrink-0 items-center gap-3.5 pr-3.5 will-change-transform">
            {row2Modules.map((mod, idx) => (
              <ModulePill key={`r2-a-${idx}-${mod}`} label={mod} />
            ))}
            {row2Modules.map((mod, idx) => (
              <ModulePill key={`r2-b-${idx}-${mod}`} label={mod} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
