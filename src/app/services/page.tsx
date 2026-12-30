"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Clock, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { useBooking } from "@/components/BookingContext";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

const FILTER_TABS = [
  { id: "all", label: "All Departments" },
  { id: "mechanical", label: "Mechanical" },
  { id: "diagnostics", label: "Diagnostics & EV" },
  { id: "bodywork", label: "Bodywork & Paint" },
  { id: "detailing", label: "Detailing & Ceramic" },
  { id: "lubrication", label: "Lubrication" },
  { id: "recovery", label: "24/7 Recovery" },
];

export default function ServicesPage() {
  const [active, setActive] = useState("all");
  const { openBooking } = useBooking();

  const filtered =
    active === "all" ? SERVICES : SERVICES.filter((s) => s.category === active);

  return (
    <div className="min-h-screen bg-[#f6f5f1] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Our Departments"
          title="Atelier-grade automotive"
          italicAccent="services."
          description="Every discipline operates inside its own climate-controlled, tooling-dedicated bay—from routine synthetic servicing to aluminum body restoration and high-voltage EV diagnostics."
        />

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const isSelected = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                  isSelected
                    ? "border-[#c81e27] bg-[#c81e27] text-white shadow-sm shadow-[#c81e27]/25"
                    : "border-black/12 bg-white text-[#52525e] hover:border-[#c81e27]/45 hover:text-[#121216]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Service Detail Rows */}
        <div className="mt-12 space-y-8">
          {filtered.map((svc, idx) => (
            <Reveal
              key={svc.id}
              delay={idx * 0.05}
              className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_18px_50px_-30px_rgba(18,18,22,0.12)] transition hover:border-[#c81e27]/40"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative min-h-[280px] bg-[#121216] lg:col-span-5">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 rounded-full border border-white/25 bg-[#121216]/75 px-3 py-1 font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#ff5e66] backdrop-blur-md">
                    {svc.code} · {svc.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div>
                    <h2 className="font-[family-name:var(--font-dm-serif)] text-3xl text-[#121216]">
                      {svc.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#52525e] sm:text-base">
                      {svc.fullDesc}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {svc.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2.5 text-sm text-[#26262e]">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#c81e27]/25 bg-[#c81e27]/10 text-[#c81e27]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-6">
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6e6e7a]">
                          Starting From
                        </p>
                        <p className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#121216]">
                          LKR {svc.startingPriceLkr.toLocaleString("en-US")}
                        </p>
                      </div>
                      <div className="h-8 w-px bg-black/10" />
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6e6e7a]">
                          Typical Turnaround
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#121216]">
                          <Clock className="h-3.5 w-3.5 text-[#c81e27]" />
                          {svc.duration}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          service: svc.title,
                          emergency: svc.category === "recovery",
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#c81e27] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-md shadow-[#c81e27]/20 transition hover:bg-[#a91820]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Book via WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
