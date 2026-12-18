"use client";

import React from "react";
import Image from "next/image";
import {
  Layers,
  LayoutGrid,
  Workflow,
  Eye,
  Clock,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Centralized management",
    description:
      "Every part of the business sits behind one login and one sidebar.",
  },
  {
    icon: LayoutGrid,
    title: "Simplified operations",
    description:
      "Move from enquiry to booking to payment without retyping the same details.",
  },
  {
    icon: Workflow,
    title: "Better workflow management",
    description:
      "Everyone works from the same records, so hand-offs stay clean.",
  },
  {
    icon: Eye,
    title: "Improved visibility",
    description:
      "See received, pending and total amounts, and what each booking is doing, at a glance.",
  },
  {
    icon: Clock,
    title: "Time and resource efficiency",
    description:
      "Less manual follow-up and fewer spreadsheets to reconcile at the end of the week.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Built for growth",
    description:
      "Add agents, customers and bookings without changing how you work.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div id="why-agentia" className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[796px] text-left mb-14">
          <div className="mb-3 flex items-center gap-3.5">
            <Image
              src="/images/hd-line.png"
              alt=""
              width={28}
              height={2}
              aria-hidden="true"
              className="h-[2px] w-7 shrink-0 object-contain"
            />
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 lg:font-mono lg:font-medium lg:not-italic lg:text-[12px] lg:leading-[14.4px] lg:tracking-[1.08px] lg:uppercase lg:text-[#2D60FF]">
              Why Agentia
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 lg:font-[family-name:var(--font-plus-jakarta)] lg:font-extrabold lg:not-italic lg:text-[54px] lg:leading-[57.24px] lg:tracking-[-1.89px] lg:text-[#0B1330]">
            One platform to run
            <br />
            the day-to-day.
          </h2>
          <p className="mt-4 text-base text-slate-500 lg:font-sans lg:font-normal lg:not-italic lg:text-[20px] lg:leading-[32px] lg:tracking-[0px] lg:text-[#4B5675]">
            Agentia brings customers, bookings, payments and accounts into a
            single dashboard, so your team stops switching between tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200/80 bg-white">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                tabIndex={0}
                className="group border-r border-b border-slate-200/80 bg-white p-6 sm:p-7 lg:py-[34px] lg:px-[32px] transition-colors duration-500 hover:bg-[#F3F7FF] focus-visible:bg-[#F3F7FF] focus-visible:outline-none"
              >
                <div className="mb-4 lg:mb-[20px] inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-500 group-hover:bg-[#2563EB] group-hover:text-white group-hover:rotate-[7deg] group-focus-visible:bg-[#2563EB] group-focus-visible:text-white group-focus-visible:rotate-[7deg] motion-reduce:group-hover:rotate-0 motion-reduce:group-focus-visible:rotate-0">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-slate-900 lg:font-[family-name:var(--font-plus-jakarta)] lg:font-bold lg:text-[20px] lg:leading-[25px] lg:tracking-[-0.4px] lg:text-[#0B1330]">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 lg:font-sans lg:font-normal lg:text-[16px] lg:leading-[25.6px] lg:text-[#4B5675]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
