"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "./Button";

interface PricingCardProps {
  name: string;
  subtitle: string;
  price: string;
  period?: string;
  features: string[];
  ctaText: string;
  recommended?: boolean;
  index?: number;
}

export function PricingCard({
  name,
  subtitle,
  price,
  period = "/ month",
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
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`relative flex flex-col rounded-3xl p-7 sm:p-8 transition-all ${
        recommended
          ? "bg-gradient-to-b from-blue-50 via-white to-white border-2 border-blue-600 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.28)] lg:-my-4 lg:py-11 z-10"
          : "bg-white border border-slate-200/90 shadow-[0_10px_35px_-12px_rgba(15,23,42,0.08)]"
      }`}
    >
      {recommended && (
        <div className="absolute -top-3.5 right-6 inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
          Recommended
        </div>
      )}

      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-2">
          {recommended && (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-white text-xs font-bold">
              A
            </span>
          )}
          <h3 className="text-lg font-bold text-slate-900">{name}</h3>
        </div>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>

      <div className="mb-6 flex items-baseline gap-1.5">
        <span className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
          {price}
        </span>
        <span className="text-xs font-medium text-slate-400">{period}</span>
      </div>

      <div
        className={`mb-7 rounded-2xl p-4 sm:p-5 flex-1 ${
          recommended ? "bg-blue-50/60 border border-blue-100" : "bg-slate-50/70 border border-slate-100"
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          What&apos;s included
        </p>
        <ul className="space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
              <span
                className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                  recommended ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-600"
                }`}
              >
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Button
        variant={recommended ? "primary" : "secondary"}
        size="lg"
        className="w-full"
      >
        {ctaText}
      </Button>
    </motion.div>
  );
}
