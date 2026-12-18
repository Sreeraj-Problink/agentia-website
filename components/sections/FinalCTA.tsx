"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Search,
  SlidersHorizontal,
  Download,
  List,
  LayoutGrid,
  Plus,
  Mail,
  Phone,
  Globe,
  CreditCard,
  Calendar,
  MoreHorizontal,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

const guests = [
  {
    initials: "HM",
    avatarBg: "bg-pink-400",
    name: "Haris Manam",
    guestId: "Guest ID: Guest - 1933",
    gender: "Male",
    genderStyle: "bg-blue-50 text-blue-600",
    country: "Indian",
    email: "pecholaudine@icloud.com",
    phone: "+91 948029972",
    joined: "4 Nov 2025",
    lastBooked: "No bookings yet",
  },
  {
    initials: "AY",
    avatarBg: "bg-stone-400",
    name: "Ashley Young",
    guestId: "Guest ID: Guest - 4436",
    gender: "Male",
    genderStyle: "bg-blue-50 text-blue-600",
    country: "British",
    email: "gehabis829@macnipe.com",
    phone: "+44 978431204",
    joined: "3 Nov 2025",
    lastBooked: "No bookings yet",
  },
  {
    initials: "ME",
    avatarBg: "bg-slate-400",
    name: "Maria Eliana Tominez La...",
    guestId: "Guest ID: Guest - 6891",
    gender: "Female",
    genderStyle: "bg-rose-50 text-rose-500",
    country: "Filipino",
    email: "maeliantominez@gmail.com",
    phone: "+63 945369392",
    joined: "2 Nov 2025",
    lastBooked: "No bookings yet",
  },
];

export function FinalCTA() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#F0F7FF] to-[#E8F8FA] px-5 pt-14 sm:px-12 sm:pt-16 text-center border border-[#E3E8F3]"
        >
          <div className="mx-auto max-w-3xl">
            <SectionHeader
              align="center"
              title="Ready to take your business operations to the next level?"
              description="Bring your business processes together and experience a smarter way to manage your operations with Agantia."
            />
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a href="https://staging.agantia.com/login" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="https://staging.agantia.com/login" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Book a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          {/* CRM > Guests Dashboard Preview */}
          <div className="mx-auto mt-12 max-w-5xl rounded-t-2xl border border-b-0 border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_-10px_40px_-15px_rgba(37,99,235,0.14)] text-left">
            {/* Breadcrumb & Top Action */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-[11px] font-medium text-slate-400">
                  <span className="text-rose-500">CRM</span> &gt; Guests
                </p>
                <h3 className="text-base sm:text-lg font-bold text-[#0B1330] mt-0.5">
                  Guests
                </h3>
                <p className="text-[11px] text-slate-400">
                  Keep all guest details organized and accessible.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white shadow-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Create Guest</span>
              </button>
            </div>

            {/* Search & Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
              <div className="flex flex-1 min-w-[200px] items-center gap-2">
                <div className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-1.5 text-xs text-slate-400">
                  <Search className="h-3.5 w-3.5 shrink-0" />
                  <span>Search guests...</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Filter</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600">
                  <Download className="h-3.5 w-3.5" />
                  <span>Export</span>
                </span>
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
                  <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-500">
                    <List className="h-3 w-3" />
                    List
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-600">
                    <LayoutGrid className="h-3 w-3" />
                    Grid
                  </span>
                </div>
              </div>
            </div>

            {/* Guest Profile Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {guests.map((guest) => (
                <div
                  key={guest.name}
                  className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)]"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${guest.avatarBg}`}
                      >
                        {guest.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {guest.name}
                          </p>
                          <span
                            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${guest.genderStyle}`}
                          >
                            {guest.gender}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 truncate">
                          {guest.guestId}
                        </p>
                      </div>
                    </div>
                    <MoreHorizontal className="h-4 w-4 shrink-0 text-slate-400" />
                  </div>

                  {/* Contact Details */}
                  <div className="space-y-1.5 text-[11px] text-slate-600 border-b border-slate-100 pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <Globe className="h-3 w-3 text-slate-400 shrink-0" />
                      <span className="truncate">{guest.country}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3 text-slate-400 shrink-0" />
                      <span className="truncate">{guest.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3 w-3 text-slate-400 shrink-0" />
                      <span className="truncate">{guest.phone}</span>
                    </div>
                  </div>

                  {/* Joined & Last Booked */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] mb-3">
                    <div>
                      <p className="text-slate-400">Joined on</p>
                      <p className="font-semibold text-slate-800">{guest.joined}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Last booked on</p>
                      <p className="font-semibold text-slate-800">{guest.lastBooked}</p>
                    </div>
                  </div>

                  {/* Payments & Bookings Footer */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <CreditCard className="h-3 w-3 text-rose-500" />
                        <div>
                          <p className="text-[10px] font-bold text-slate-800 leading-none">0</p>
                          <p className="text-[9px] text-slate-400">Payments</p>
                        </div>
                      </div>
                      <ChevronRight className="h-3 w-3 text-slate-400" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-rose-500" />
                        <div>
                          <p className="text-[10px] font-bold text-slate-800 leading-none">0</p>
                          <p className="text-[9px] text-slate-400">Bookings</p>
                        </div>
                      </div>
                      <ChevronRight className="h-3 w-3 text-slate-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
