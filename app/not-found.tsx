"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="relative flex-1 flex items-center justify-center overflow-hidden px-4 py-20 sm:py-28">
        {/* Soft Cyan/Blue Ambient Glow */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(16,200,224,0.14)_0%,rgba(45,96,255,0.06)_45%,transparent_70%)] blur-3xl -z-10"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-xl text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <motion.p
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="font-[family-name:var(--font-plus-jakarta)] text-[104px] sm:text-[140px] font-extrabold leading-none tracking-tight bg-[linear-gradient(120deg,#10C8E0_7.74%,#2D60FF_92.26%)] bg-clip-text text-transparent select-none"
            >
              404
            </motion.p>

            <h1 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1330]">
              Oops! Page Not Found
            </h1>

            <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-[#4B5675]">
              The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link href="/" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <Home className="h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => router.back()}
                className="w-full sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" />
                Go Back
              </Button>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
