"use client";

import React from "react";
import { Check, Clock, ArrowUpRight } from "lucide-react";
import { SERVICE_PACKAGES } from "@/lib/data";
import { useBooking } from "@/components/BookingContext";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { QuoteEstimator } from "@/components/QuoteEstimator";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export default function PackagesPage() {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-[#f6f5f1] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Service Tiers & Pricing"
          title="Transparent packages,"
          italicAccent="tailored to your drive."
          description="Every package uses genuine OEM filters, factory-approved synthetic fluids, and includes a full digital inspection report sent via WhatsApp."
        />

        {/* Packages Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PACKAGES.map((pkg, idx) => {
            const highlighted = pkg.badge === "Most Popular";
            return (
              <Reveal
                key={pkg.id}
                delay={idx * 0.06}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition ${
                  highlighted
                    ? "border-[#c81e27]/55 bg-white shadow-[0_24px_60px_-24px_rgba(200,30,39,0.28)] ring-1 ring-[#c81e27]/15"
                    : "border-black/10 bg-white shadow-[0_12px_36px_-24px_rgba(18,18,22,0.12)] hover:border-black/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#636370]">
                      Tier 0{idx + 1}
                    </span>
                    {pkg.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          highlighted
                            ? "bg-[#c81e27] text-white"
                            : "border border-black/12 bg-[#f6f5f1] text-[#121216]"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-[family-name:var(--font-dm-serif)] text-2xl text-[#121216]">
                    {pkg.name}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525e]">
                    {pkg.subtitle}
                  </p>

                  <div className="mt-5 border-y border-black/8 py-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6e6e7a]">
                      Starting From
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#121216]">
                      LKR {pkg.basePriceLkr.toLocaleString("en-US")}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-[#52525e]">
                      <Clock className="h-3 w-3 text-[#c81e27]" />
                      {pkg.duration} · {pkg.recommendedFor}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-[#26262e]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c81e27]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: `${pkg.name} Package (LKR ${pkg.basePriceLkr.toLocaleString("en-US")}+)`,
                    })
                  }
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    highlighted
                      ? "bg-[#c81e27] text-white shadow-md shadow-[#c81e27]/20 hover:bg-[#a91820]"
                      : "border border-black/12 bg-[#f6f5f1] text-[#121216] hover:border-[#c81e27] hover:bg-[#c81e27] hover:text-white"
                  }`}
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Select Tier</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Full Interactive Estimator */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="Custom Quote Builder"
            title="Estimate your exact"
            italicAccent="vehicle class & add-ons."
            description="Fine-tune your booking below and send the structured summary straight to our WhatsApp desk (076 777 3029)."
            className="mb-10"
          />
          <QuoteEstimator />
        </div>
      </div>
    </div>
  );
}
