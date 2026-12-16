import React from "react";
import Image from "next/image";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";

const footerColumns = [
  {
    title: "Product",
    links: ["Features", "Operations", "Workflows", "Integrations", "Pricing"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Customers", "Security", "Contact"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API Reference", "Help Center", "Status"],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a1128] text-slate-300 pt-16 sm:pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Image
              src="/images/agentia-logo-white.png"
              alt="Agentia"
              width={132}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              The all-in-one business management platform for modern operations,
              finance, and team collaboration.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-blue-400" />
                <span>hello@agentia.app</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Highlighted Contact / CTA Card */}
          <div className="md:col-span-3">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-5 text-white shadow-lg shadow-blue-950/50">
              <h3 className="text-sm font-bold">Need a custom setup?</h3>
              <p className="mt-1.5 text-xs text-blue-100 leading-relaxed">
                Talk with our solutions team for tailored onboarding and
                enterprise pricing.
              </p>
              <a
                href="#pricing"
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
              >
                Book a Call
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-xs text-slate-500">
          <p>&copy; 2026 Agentia Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

        {/* Large Decorative Brand Wordmark */}
        <div
          className="pointer-events-none select-none text-center pt-4"
          aria-hidden="true"
        >
          <span className="text-[18vw] sm:text-[140px] lg:text-[180px] font-bold tracking-tighter leading-none text-white/[0.04]">
            agentia
          </span>
        </div>
      </div>
    </footer>
  );
}
