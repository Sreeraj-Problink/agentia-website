"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "/#operations" },
  { label: "About Us", href: "/#about" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const closeDrawer = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center focus:outline-none">
          <Image
            src="/images/agentia-logo.png"
            alt="Agentia"
            width={124}
            height={43}
            priority
            className="h-[43px] w-[124px] object-contain"
          />
        </Link>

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
          <motion.a
            href="https://staging.agantia.com/login"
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
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={menuButtonRef}
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-left-drawer"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Left-Side Slide-Out Mobile Navigation Drawer (Portaled to document.body to escape header stacking context) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div
                className="fixed inset-0 z-[100] md:hidden"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
              >
                {/* Dark Semi-Transparent Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: "easeInOut" }}
                  onClick={closeDrawer}
                  className="fixed inset-0 z-[100] bg-black/50"
                  aria-hidden="true"
                />

                {/* Left Slide-Out Drawer */}
                <motion.aside
                  id="mobile-left-drawer"
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: "easeInOut" }}
                  className="fixed top-0 left-0 z-[101] flex h-[100dvh] w-screen max-w-none flex-col bg-white shadow-2xl overflow-y-auto"
                >
                  {/* Drawer Top Bar: Logo Left, Close (X) Right */}
                  <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
                    <Link href="/" onClick={closeDrawer} className="flex items-center focus:outline-none">
                      <Image
                        src="/images/agentia-logo.png"
                        alt="Agentia"
                        width={112}
                        height={38}
                        className="h-9 w-auto object-contain"
                      />
                    </Link>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closeDrawer}
                      aria-label="Close navigation menu"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Vertical Navigation Links */}
                  <nav className="flex-1 flex flex-col gap-1 px-4 py-5" aria-label="Mobile navigation links">
                    {navLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={closeDrawer}
                        className="inline-flex items-center rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#2563EB]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>

                  {/* Mobile Actions */}
                  <div className="border-t border-slate-100 p-4 flex flex-col gap-2.5">
                    <a
                      href="https://staging.agantia.com/login"
                      onClick={closeDrawer}
                      className="w-full inline-flex items-center justify-center bg-white border border-slate-200 px-5 py-2.5 font-[family-name:var(--font-plus-jakarta)] text-[14px] font-semibold not-italic leading-none tracking-[0px] text-slate-800 hover:text-[#2563EB] transition-colors duration-200 rounded-xl"
                    >
                      Login
                    </a>
                    <a
                      href="https://staging.agantia.com/login"
                      title="Book a Demo"
                      onClick={closeDrawer}
                      className="w-full h-[40px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] font-[family-name:var(--font-plus-jakarta)] text-[14px] font-semibold text-white text-center shadow-[0_10px_28px_-4px_rgba(37,99,235,0.55)] transition-colors cursor-pointer"
                    >
                      <span>Book a Demo</span>
                      <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M3.48602 7.574L7.54602 3.22V4.284L3.48602 -9.53674e-07H5.40402L8.73602 3.402V4.102L5.40402 7.574H3.48602ZM1.95503e-05 4.494V3.066H7.43402V4.494H1.95503e-05Z" fill="white" />
                      </svg>
                    </a>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
