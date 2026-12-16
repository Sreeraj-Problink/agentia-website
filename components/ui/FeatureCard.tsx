"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  highlighted?: boolean;
  index?: number;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  highlighted = false,
  index = 0,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      className={`group rounded-2xl p-6 transition-all duration-200 ${
        highlighted
          ? "bg-blue-50/80 border border-blue-200/80 shadow-sm shadow-blue-500/5"
          : "bg-white border border-slate-100 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] hover:border-blue-100 hover:shadow-[0_8px_24px_-6px_rgba(37,99,235,0.1)]"
      }`}
    >
      <div
        className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
          highlighted
            ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
            : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-500">{description}</p>
    </motion.div>
  );
}
