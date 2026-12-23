"use client";

import React from "react";
import { Sprout, Building2, Calendar } from "lucide-react";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const plans = [
  {
    name: "Starter plan",
    subtitle: "Automate your entire financial workflow.",
    price: "3,000",
    period: "/ Year",
    badge: "Save 600",
    icon: Sprout,
    ctaText: "Get Started",
    recommended: false,
    features: [
      "Discovery workshop",
      "Opportunity brief",
      "Clickable UX",
      "2 data sources & 2 integrations",
    ],
  },
  {
    name: "Enterprise plan",
    subtitle:
      "Unlimited opportunity, dedicated onboarding, all included in one custom enterprise quote.",
    price: "12,000",
    period: "/ Year",
    icon: Building2,
    ctaText: "Book a Demo",
    recommended: true,
    features: [
      "Everything in Starter",
      "CI/CD, tracing, alerts & guardrails",
      "Full evaluation dashboard",
      "3 data sources & 3 integrations",
    ],
  },
  {
    name: "Monthly plan",
    subtitle: "Automate your entire financial workflow.",
    price: "300",
    period: "/ Month",
    icon: Calendar,
    ctaText: "Get Started",
    recommended: false,
    features: [
      "Opportunity brief",
      "Clickable UX",
      "2 data sources & 2 integrations",
    ],
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 relative w-full bg-gradient-to-b from-white via-[#F5FAFF] to-[#EEF5FF] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle Square Grid Pattern in Upper Portion */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(203, 213, 225, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.55) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Top-Center Soft White/Blue Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-[radial-gradient(circle,rgba(234,244,255,0.9)_0%,rgba(255,255,255,0)_70%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Left-Side Subtle Lavender-Blue Glow */}
      <div
        className="pointer-events-none absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.65)_0%,rgba(224,231,255,0)_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Bottom-Right Soft Light-Blue Glow */}
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(186,230,253,0.55)_0%,rgba(234,244,255,0)_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          label="PRICING"
          title={
            <>
              Simple Pricing.
              <br />
              Powerful Business Management.
            </>
          }
          description="Choose the right plan to simplify your operations, connect your workflows, and grow your business with Agentia."
          className="mx-auto max-w-3xl mb-16 sm:mb-20"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
