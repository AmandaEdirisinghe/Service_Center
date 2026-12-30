"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Activity, ArrowUpRight, ShieldCheck } from "lucide-react";
import { DIAGNOSTIC_MODULES } from "@/lib/data";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useBooking } from "./BookingContext";

export function DiagnosticsLab() {
  const [activeId, setActiveId] = useState(DIAGNOSTIC_MODULES[0].id);
  const { openBooking } = useBooking();
  const active =
    DIAGNOSTIC_MODULES.find((m) => m.id === activeId) ?? DIAGNOSTIC_MODULES[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_24px_60px_-34px_rgba(18,18,22,0.16)]">
      {/* Tab Selector Bar */}
      <div className="flex flex-wrap gap-1.5 border-b border-black/8 bg-[#eceae4]/75 p-2.5 sm:gap-2">
        {DIAGNOSTIC_MODULES.map((mod) => {
          const isSelected = mod.id === activeId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveId(mod.id)}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition sm:text-sm ${
                isSelected ? "text-[#121216]" : "text-[#5a5a66] hover:text-[#121216]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="diag-active-tab"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  className="absolute inset-0 rounded-xl border border-[#c81e27]/25 bg-white shadow-sm"
                />
              )}
              <span
                className={`relative z-10 font-[family-name:var(--font-space-grotesk)] text-[11px] ${
                  isSelected ? "font-bold text-[#c81e27]" : "opacity-65"
                }`}
              >
                {mod.code.slice(-4)}
              </span>
              <span className="relative z-10">{mod.tab}</span>
            </button>
          );
        })}
      </div>

      {/* Active Diagnostic Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Visual Cockpit */}
          <div className="relative min-h-[320px] overflow-hidden bg-[#121216] lg:col-span-6 lg:min-h-[460px]">
            <Image
              src={active.image}
              alt={active.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d]/85 via-[#0a0a0d]/25 to-transparent" />

            {/* Live telemetry readout overlay */}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#0d0d11]/82 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
              <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                <span className="inline-flex items-center gap-2 text-[#5ce88f]">
                  <Activity className="h-3.5 w-3.5" />
                  Live Telemetry Sample
                </span>
                <span className="font-[family-name:var(--font-space-grotesk)] text-white/75">
                  {active.code}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {active.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5"
                  >
                    <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-white sm:text-base">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-tight text-white/70">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Specifications Panel */}
          <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c81e27]/20 bg-[#c81e27]/6 px-3 py-1 text-[11px] font-semibold text-[#c81e27]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Zero-Guesswork Engineering Report
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-dm-serif)] text-2xl leading-snug text-[#121216] sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52525e]">
                {active.description}
              </p>

              <ul className="mt-6 space-y-3">
                {active.checks.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#26262e]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#c81e27]/25 bg-[#c81e27]/10 text-[#c81e27]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6e6e7a]">
                  Diagnostic Audit Fee
                </p>
                <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#121216]">
                  LKR {active.priceLkr.toLocaleString("en-US")}
                  <span className="ml-1.5 text-xs font-normal text-[#636370]">onwards</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openBooking({
                    service: `EV, Hybrid & Dealer Diagnostics — ${active.tab}`,
                    notes: `Requesting ${active.title} (${active.code}).`,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#c81e27] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-md shadow-[#c81e27]/20 transition hover:bg-[#a91820]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Book Scan</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
