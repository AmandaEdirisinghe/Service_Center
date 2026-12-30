import type { Metadata } from "next";
import { DiagnosticsLab } from "@/components/DiagnosticsLab";
import { SectionHeading, Reveal } from "@/components/MotionPrimitives";
import { Cpu, Zap, Eye, Gauge } from "lucide-react";

export const metadata: Metadata = {
  title: "Diagnostics Lab | Kronos Autohaus Colombo",
  description:
    "Advanced EV high-voltage diagnostics, hybrid battery analytics, ADAS calibration, and OEM dealer-level telemetry scans in Colombo.",
};

const CAPABILITIES = [
  {
    icon: Zap,
    title: "EV High-Voltage Certified",
    desc: "Dedicated insulated bays and PPE-certified engineers handling 400V & 800V BEV architectures safely.",
  },
  {
    icon: Gauge,
    title: "Pre-Purchase Inspections",
    desc: "Comprehensive battery SoH, paint thickness gauge, and ECU mileage integrity audits before you buy.",
  },
  {
    icon: Eye,
    title: "ADAS & Matrix Lighting",
    desc: "Optical targets for lane-assist cameras, blind-spot radar, 360° stitching, and adaptive headlamp beams.",
  },
  {
    icon: Cpu,
    title: "84+ Module Sweep",
    desc: "Live sensor waveform capture across engine, transmission, air suspension, ABS, climate, and infotainment.",
  },
];

export default function DiagnosticsPage() {
  return (
    <div className="min-h-screen bg-[#f6f5f1] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Diagnostics Laboratory"
          title="Precision data before"
          italicAccent="a single wrench turns."
          description="Eliminate expensive trial-and-error repairs. Our dealer-level diagnostic hardware decodes complex European, hybrid, and electric vehicle faults with pinpoint accuracy."
        />

        <div className="mt-12">
          <DiagnosticsLab />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <Reveal
                key={cap.title}
                delay={idx * 0.06}
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm shadow-black/[0.03] transition hover:border-[#c81e27]/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c81e27]/20 bg-[#c81e27]/8 text-[#c81e27]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#121216]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525e]">
                  {cap.desc}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
