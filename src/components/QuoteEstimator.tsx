"use client";

import React, { useState, useMemo } from "react";
import { Check, Clock, Sparkles, ExternalLink } from "lucide-react";
import {
  SERVICE_PACKAGES,
  VEHICLE_CLASSES,
  ESTIMATOR_ADDONS,
} from "@/lib/data";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  SITE_CONTACT,
  buildWhatsAppUrl,
  formatQuoteMessage,
} from "@/lib/whatsapp";

export function QuoteEstimator() {
  const [vehicleClassId, setVehicleClassId] = useState(VEHICLE_CLASSES[1].id);
  const [packageId, setPackageId] = useState(SERVICE_PACKAGES[1].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["ev-scan"]);

  const vehicleClass =
    VEHICLE_CLASSES.find((v) => v.id === vehicleClassId) ?? VEHICLE_CLASSES[0];
  const basePackage =
    SERVICE_PACKAGES.find((p) => p.id === packageId) ?? SERVICE_PACKAGES[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { totalLkr, addonLabels, estimatedHours } = useMemo(() => {
    const scaledBase =
      Math.round((basePackage.basePriceLkr * vehicleClass.multiplier) / 500) * 500;
    const chosenAddons = ESTIMATOR_ADDONS.filter((a) => selectedAddons.includes(a.id));
    const addonsSum = chosenAddons.reduce((sum, a) => sum + a.priceLkr, 0);
    const extraHours = chosenAddons.reduce((sum, a) => sum + a.hours, 0);

    const baseHours =
      basePackage.id === "atelier-signature"
        ? 10
        : basePackage.id === "grand-tourer"
        ? 5
        : basePackage.id === "ev-hybrid-shield"
        ? 3.5
        : 2.5;

    const totalHours = baseHours + extraHours;
    const hoursLabel =
      totalHours >= 9
        ? `${Math.ceil(totalHours / 8)} – ${Math.ceil(totalHours / 8) + 1} working days`
        : `${totalHours.toFixed(totalHours % 1 === 0 ? 0 : 1)} hrs approx.`;

    return {
      totalLkr: scaledBase + addonsSum,
      addonLabels: chosenAddons.map((a) => a.label),
      estimatedHours: hoursLabel,
    };
  }, [basePackage, vehicleClass, selectedAddons]);

  const waUrl = buildWhatsAppUrl(
    formatQuoteMessage({
      vehicleClass: vehicleClass.label,
      baseTier: basePackage.name,
      addons: addonLabels,
      estimatedTotalLkr: totalLkr,
      estimatedHours,
    })
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Builder Controls */}
      <div className="space-y-6 rounded-3xl border border-black/10 bg-white p-6 shadow-[0_18px_50px_-30px_rgba(18,18,22,0.12)] sm:p-8 lg:col-span-8">
        {/* Step 1: Vehicle Class */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c81e27]">
            Step 01 · Select Vehicle Class
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {VEHICLE_CLASSES.map((vc) => {
              const active = vc.id === vehicleClassId;
              return (
                <button
                  key={vc.id}
                  type="button"
                  onClick={() => setVehicleClassId(vc.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? "border-[#c81e27] bg-[#c81e27] text-white shadow-sm shadow-[#c81e27]/25"
                      : "border-black/12 bg-[#f6f5f1] text-[#3d3d47] hover:border-[#c81e27]/50 hover:text-[#121216]"
                  }`}
                >
                  {vc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Base Package */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c81e27]">
            Step 02 · Choose Base Package
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SERVICE_PACKAGES.map((pkg) => {
              const active = pkg.id === packageId;
              const scaled =
                Math.round((pkg.basePriceLkr * vehicleClass.multiplier) / 500) * 500;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setPackageId(pkg.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#c81e27] bg-[#c81e27]/[0.05] shadow-sm"
                      : "border-black/10 bg-[#faf9f6] text-[#52525e] hover:border-black/25 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#121216]">{pkg.name}</p>
                      <p className="mt-1 text-xs text-[#636370]">{pkg.subtitle}</p>
                    </div>
                    {active && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c81e27] text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#121216]">
                    LKR {scaled.toLocaleString("en-US")}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Optional Add-ons */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c81e27]">
            Step 03 · Enhance with Specialist Add-ons
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ESTIMATOR_ADDONS.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition ${
                    checked
                      ? "border-[#121216]/30 bg-[#121216]/[0.05] text-[#121216]"
                      : "border-black/10 bg-[#faf9f6] text-[#52525e] hover:border-black/20 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        checked
                          ? "border-[#c81e27] bg-[#c81e27] text-white"
                          : "border-black/25 bg-white"
                      }`}
                    >
                      {checked && <Check className="h-2.5 w-2.5" />}
                    </span>
                    <span className="text-xs font-medium">{addon.label}</span>
                  </div>
                  <span className="shrink-0 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold text-[#121216]">
                    +{addon.priceLkr.toLocaleString("en-US")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Estimate Summary Card — crisp elevated obsidian accent card */}
      <div className="flex flex-col justify-between rounded-3xl border border-[#121216]/10 bg-[#141419] p-6 text-white shadow-[0_24px_60px_-24px_rgba(18,18,22,0.38)] sm:p-8 lg:col-span-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c81e27]/45 bg-[#c81e27]/20 px-3 py-1 text-[11px] font-medium text-white">
            <Sparkles className="h-3.5 w-3.5 text-[#ff616a]" />
            Instant Estimate
          </div>

          <div className="mt-6 border-b border-white/12 pb-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/65">
              Estimated Total (LKR)
            </p>
            <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white">
              {totalLkr.toLocaleString("en-US")}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs text-white/75">
              <Clock className="h-3.5 w-3.5 text-[#ef4b54]" />
              <span>Estimated Bay Time: {estimatedHours}</span>
            </div>
          </div>

          <div className="mt-5 space-y-2.5 text-xs">
            <div className="flex justify-between text-white/65">
              <span>Vehicle Class</span>
              <span className="font-medium text-white">{vehicleClass.label}</span>
            </div>
            <div className="flex justify-between text-white/65">
              <span>Base Package</span>
              <span className="font-medium text-white">{basePackage.name}</span>
            </div>
            <div className="flex justify-between text-white/65">
              <span>Add-ons Selected</span>
              <span className="font-medium text-white">{addonLabels.length}</span>
            </div>
          </div>

          {addonLabels.length > 0 && (
            <ul className="mt-4 space-y-1.5 rounded-xl border border-white/10 bg-white/[0.05] p-3.5 text-[11px] text-white/80">
              {addonLabels.map((label) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#ef4b54]" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-8 space-y-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3.5 text-sm font-semibold text-[#06180d] shadow-lg shadow-[#25d366]/20 transition hover:bg-[#32e174]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Send Quote to WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" />
          </a>
          <p className="text-center text-[11px] text-white/50">
            Direct to {SITE_CONTACT.phoneLocal} · Final quote confirmed after digital vehicle check.
          </p>
        </div>
      </div>
    </div>
  );
}
