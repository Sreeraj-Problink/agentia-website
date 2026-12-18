"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, LucideIcon } from "lucide-react";

interface PricingCardProps {
  name: string;
  subtitle: string;
  price: string;
  period: string;
  badge?: string;
  icon: LucideIcon;
  features: string[];
  ctaText: string;
  recommended?: boolean;
  index?: number;
}

export function PricingCard({
  name,
  subtitle,
  price,
  period,
  badge,
  icon: Icon,
  features,
  ctaText,
  recommended = false,
  index = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      style={
        recommended
          ? {
              background:
                "radial-gradient(circle at 88% 10%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0.08) 32%, rgba(255, 255, 255, 0) 62%), #FFFFFF",
            }
          : undefined
      }
      className={`group relative flex flex-col rounded-[24px] p-7 sm:p-8 will-change-transform transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] motion-reduce:hover:translate-y-0 ${
        recommended
          ? "border border-[#5B9BFF]/80 shadow-[0_18px_50px_-10px_rgba(37,99,235,0.22),0_0_24px_-4px_rgba(56,189,248,0.18)] hover:shadow-[0_26px_64px_-10px_rgba(37,99,235,0.28),0_0_32px_-4px_rgba(56,189,248,0.24)] lg:-my-5 lg:py-10 z-10"
          : "bg-white border border-[#101A35]/15 shadow-[0_18px_48px_-8px_rgba(16,26,53,0.18),0_0_24px_-4px_rgba(16,26,53,0.10)] hover:border-[#CFE2FF] hover:shadow-[0_24px_56px_-8px_rgba(16,26,53,0.24),0_0_28px_-4px_rgba(16,26,53,0.14)]"
      }`}
    >
      {/* Plan Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              recommended
                ? "bg-[#2563EB] text-white shadow-sm shadow-blue-600/25"
                : "bg-[#EAF4FF] text-[#2563EB]"
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold text-[#101A35] leading-snug">
            {name}
          </h3>
        </div>

        {recommended && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#101A35] px-3 py-1 text-[11px] font-semibold text-white">
            ✦ Recommended
          </span>
        )}
      </div>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm leading-relaxed text-[#657087] mb-6 min-h-[40px]">
        {subtitle}
      </p>

      {/* Price */}
      <div className="mb-3 flex items-baseline gap-1.5">
        <span
          className={`text-4xl sm:text-[44px] font-extrabold tracking-tight leading-none ${
            recommended
              ? "bg-gradient-to-r from-[#101A35] via-[#2563EB] to-[#10C8E0] bg-clip-text text-transparent"
              : "text-[#101A35]"
          }`}
        >
          {price}
        </span>
        <span className="text-xs font-medium text-[#657087]">{period}</span>
      </div>

      {/* Optional Savings Badge */}
      <div className="mb-6 min-h-[26px]">
        {badge && (
          <span className="inline-flex items-center rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
            {badge}
          </span>
        )}
      </div>

      {/* Feature List Container */}
      <div
        className={`mb-7 rounded-2xl p-5 flex-1 ${
          recommended
            ? "bg-white border border-[#E6ECF5] shadow-[0_8px_24px_-8px_rgba(16,26,53,0.08)]"
            : "bg-[#F3F7FD] border border-[#E6ECF5]/70"
        }`}
      >
        <ul className="space-y-3.5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm font-medium text-[#101A35]"
            >
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <a
        href="https://staging.agantia.com/login"
        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
          recommended
            ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-[0_10px_28px_-4px_rgba(37,99,235,0.5)]"
            : "bg-white text-[#2563EB] border border-[#E2E8F0] hover:bg-[#F5FAFF] hover:border-[#B8DCFF]"
        }`}
      >
        <span>{ctaText}</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </motion.div>
  );
}
