"use client";

import React from "react";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const plans = [
  {
    name: "Starter",
    subtitle: "For small teams getting organized",
    price: "$29",
    period: "/ month",
    ctaText: "Start Free Trial",
    recommended: false,
    features: [
      "Up to 5 team members",
      "Core project & task tracking",
      "Automated client invoicing",
      "10+ native integrations",
      "Email support",
    ],
  },
  {
    name: "Growth",
    subtitle: "For scaling operations & finance",
    price: "$79",
    period: "/ month",
    ctaText: "Get Started Now",
    recommended: true,
    features: [
      "Up to 25 team members",
      "Unlimited automated workflows",
      "Live financial & margin analytics",
      "Client & vendor portals",
      "50+ integrations & API access",
      "Priority 24/7 support",
    ],
  },
  {
    name: "Enterprise",
    subtitle: "For multi-entity organizations",
    price: "$199",
    period: "/ month",
    ctaText: "Contact Sales",
    recommended: false,
    features: [
      "Unlimited team members",
      "Multi-entity & multi-currency",
      "Custom roles & audit logs",
      "Dedicated onboarding manager",
      "99.99% uptime SLA",
    ],
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative bg-white py-20 sm:py-28 overflow-hidden">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[820px] rounded-full bg-blue-50/70 blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          label="Pricing"
          title={
            <>
              Simple Pricing.
              <br />
              Powerful Business Management.
            </>
          }
          description="Transparent plans with no hidden per-module fees. Start free for 14 days."
          className="mx-auto max-w-3xl mb-14 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
