"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "About Us", href: "#operations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center focus:outline-none">
          <Image
            src="/images/agentia-logo.png"
            alt="Agentia"
            width={124}
            height={43}
            priority
            className="h-[43px] w-[124px] object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex items-center text-sm font-medium text-slate-600 transition-all duration-300 ease-out hover:-translate-y-[3px] hover:text-[#2563EB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <motion.a
            href="https://staging.agantia.com/login"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="inline-flex items-center justify-center bg-transparent px-3.5 py-2 font-[family-name:var(--font-plus-jakarta)] text-[14px] font-semibold not-italic leading-none tracking-[0px] text-slate-600 hover:text-[#2563EB] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-xl"
          >
            Login
          </motion.a>
          <motion.button
            type="button"
            title="Book a Demo"
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="inline-flex h-[40px] w-[146px] items-center justify-center gap-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] font-[family-name:var(--font-plus-jakarta)] text-[14px] font-semibold text-white text-center shadow-[0_10px_28px_-4px_rgba(37,99,235,0.55)] hover:shadow-[0_14px_32px_-4px_rgba(37,99,235,0.65)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <span className="inline-flex items-center leading-normal">Book a Demo</span>
            <motion.span
              variants={{
                rest: { x: 0 },
                hover: { x: 5 },
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-[4px] inline-flex items-center"
            >
              <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3.48602 7.574L7.54602 3.22V4.284L3.48602 -9.53674e-07H5.40402L8.73602 3.402V4.102L5.40402 7.574H3.48602ZM1.95503e-05 4.494V3.066H7.43402V4.494H1.95503e-05Z" fill="white" />
              </svg>
            </motion.span>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-3 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-all duration-300 ease-out hover:-translate-y-[3px] hover:text-[#2563EB]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
            <motion.a
              href="https://staging.agantia.com/login"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-full inline-flex items-center justify-center bg-white border border-slate-200 px-5 py-2.5 font-[family-name:var(--font-plus-jakarta)] text-[14px] font-semibold not-italic leading-none tracking-[0px] text-slate-800 hover:text-[#2563EB] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-xl"
            >
              Login
            </motion.a>
            <motion.button
              type="button"
              title="Book a Demo"
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="w-full h-[40px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] font-[family-name:var(--font-plus-jakarta)] text-[14px] font-semibold text-white text-center shadow-[0_10px_28px_-4px_rgba(37,99,235,0.55)] hover:shadow-[0_14px_32px_-4px_rgba(37,99,235,0.65)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              <span className="inline-flex items-center leading-normal">Book a Demo</span>
              <motion.span
                variants={{
                  rest: { x: 0 },
                  hover: { x: 5 },
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mt-[4px] inline-flex items-center"
              >
                <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M3.48602 7.574L7.54602 3.22V4.284L3.48602 -9.53674e-07H5.40402L8.73602 3.402V4.102L5.40402 7.574H3.48602ZM1.95503e-05 4.494V3.066H7.43402V4.494H1.95503e-05Z" fill="white" />
                </svg>
              </motion.span>
            </motion.button>
          </div>
        </div>
      )}
    </header>
  );
}
