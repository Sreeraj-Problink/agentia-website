import React from "react";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Why Agantia", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const featureLinks = [
  { label: "Booking Management", href: "#operations" },
  { label: "Sales & Payment", href: "#operations" },
  { label: "Itinerary Builder", href: "#operations" },
  { label: "CRM", href: "#operations" },
  { label: "Calendar", href: "#operations" },
  { label: "Accounting", href: "#operations" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[url('/images/footer-bg.png')] bg-cover bg-center bg-no-repeat text-slate-300 pt-16 sm:pt-20 pb-0"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* Three Top Footer Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-[30fr_43fr_27fr] gap-5 items-stretch">
          {/* Card 1 – Agantia Information */}
          <div className="rounded-[24px] border border-white/10 bg-[url('/images/footer-card-info.png')] bg-cover bg-center bg-no-repeat p-7 sm:p-8 flex flex-col justify-start">
            <Image
              src="/images/agentia-logo-white.png"
              alt="Agentia"
              width={132}
              height={36}
              className="h-8 w-auto object-contain self-start mb-6"
            />
            <p className="text-[13px] leading-relaxed text-slate-300/90 mb-4">
              Ronda Sant Pere 52, 08010 Barcelona.
            </p>
            <p className="text-[13px] leading-relaxed text-slate-400">
              Inscripción en el Registro Mercantil de Barcelona. Tomo 46606,
              Folio 37, Hoja 525271.
            </p>
          </div>

          {/* Card 2 – Footer Links */}
          <div className="rounded-[24px] border border-white/10 bg-[url('/images/footer-card-links.png')] bg-cover bg-center bg-no-repeat p-7 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#38BDF8] mb-4">
                  QUICK LINKS
                </h3>
                <ul className="space-y-3 text-[13px]">
                  {quickLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#38BDF8] mb-4">
                  FEATURES
                </h3>
                <ul className="space-y-3 text-[13px]">
                  {featureLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Card 3 – Get in Touch */}
          <div className="rounded-[24px] border border-white/15 bg-[url('/images/footer-card-contact.png')] bg-cover bg-center bg-no-repeat p-7 sm:p-8 flex flex-col justify-between text-white">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[1.2px] text-white/90 mb-6">
                GET IN TOUCH
              </h3>

              <div className="space-y-4">
                <a
                  href="tel:+91123243567"
                  className="flex items-center gap-3 text-sm font-medium text-white hover:text-blue-100 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 border border-white/20">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>+91 123243567</span>
                </a>

                <a
                  href="mailto:info@agantia.com"
                  className="flex items-center gap-3 text-sm font-medium text-white hover:text-blue-100 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 border border-white/20">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span>info@agantia.com</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-8">
              <a
                href="#"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                𝕏
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                in
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                f
              </a>
            </div>
          </div>
        </div>

        {/* Two-Column Description Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 py-10 text-[12.5px] leading-[1.7] text-slate-400">
          <div className="space-y-4 text-left">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since the 1500s, when an unknown printer took a galley
              of type and scrambled it.
            </p>
            <p>
              El funcionamiento de la plataforma es muy sencillo. Se debe
              completar la solicitud, ésta información se envía a las entidades
              financieras a tiempo real con el fin de que la herramienta
              compare, negocie y escanee las mejores ofertas. Una vez aceptada
              la propuesta, se ingresa el dinero directamente en la cuenta del
              cliente.
            </p>
          </div>

          <div className="space-y-4 text-left md:text-right">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since the 1500s, when an unknown printer took a galley
              of type and scrambled it.
            </p>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since the 1500s, when an unknown printer took a galley
              of type and scrambled it.
            </p>
          </div>
        </div>

        {/* Copyright & Tagline Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10 text-xs text-slate-400">
          <p>&copy; 2026 Agantia. All rights reserved.</p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
            <span>All your business needs. All in one place.</span>
          </div>
        </div>

        {/* Large Decorative Brand Wordmark */}
        <div
          className="pointer-events-none select-none text-center pt-4"
          aria-hidden="true"
        >
          <Image
            src="/images/footer-wordmark.png"
            alt=""
            width={1200}
            height={220}
            className="mx-auto h-auto w-full max-w-5xl object-contain"
          />
        </div>
      </div>
    </footer>
  );
}
