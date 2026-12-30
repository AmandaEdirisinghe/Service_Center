"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { useBooking } from "./BookingContext";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  SITE_CONTACT,
  buildWhatsAppUrl,
  formatBookingMessage,
} from "@/lib/whatsapp";

const SERVICE_OPTIONS = [
  "Mechanical Repairs & Overhauls",
  "EV, Hybrid & Dealer Diagnostics",
  "Bodywork & Paint Restoration",
  "Paint Correction & Ceramic Shield",
  "Premium Lubrication & Fluid Care",
  "Essential Care Package (LKR 28,500+)",
  "Grand Tourer Package (LKR 54,000+)",
  "Atelier Signature Package (LKR 118,000+)",
  "EV / Hybrid Shield Package (LKR 36,500+)",
  "24/7 Emergency Flatbed Recovery",
];

const BRAND_OPTIONS = [
  "Mercedes-Benz",
  "BMW",
  "Porsche",
  "Audi",
  "Range Rover",
  "Maserati",
  "Lexus",
  "Volvo",
  "Tesla",
  "Toyota / Hybrid",
  "BYD / EV",
  "Other Luxury Marque",
];

const TIME_SLOTS = [
  "Morning (8:30 AM – 11:00 AM)",
  "Midday (11:30 AM – 2:30 PM)",
  "Afternoon (3:00 PM – 6:00 PM)",
];

export function WhatsAppDrawer() {
  const { isOpen, prefill, closeBooking } = useBooking();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const formKey = `${prefill.service ?? "default"}-${prefill.emergency ? "1" : "0"}-${prefill.notes ?? ""}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeBooking}
            className="absolute inset-0 bg-[#121216]/55 backdrop-blur-sm"
          />

          {/* Panel */}
          <WhatsAppDrawerContent
            key={formKey}
            initialService={prefill.service ?? SERVICE_OPTIONS[0]}
            initialEmergency={Boolean(prefill.emergency)}
            initialNotes={prefill.notes ?? ""}
            onClose={closeBooking}
          />
        </div>
      )}
    </AnimatePresence>
  );
}

interface DrawerContentProps {
  initialService: string;
  initialEmergency: boolean;
  initialNotes: string;
  onClose: () => void;
}

function WhatsAppDrawerContent({
  initialService,
  initialEmergency,
  initialNotes,
  onClose,
}: DrawerContentProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleBrand, setVehicleBrand] = useState("Mercedes-Benz");
  const [vehicleModel, setVehicleModel] = useState("");
  const [service, setService] = useState(initialService);
  const [preferredDate, setPreferredDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [pickupRequested, setPickupRequested] = useState(false);
  const [emergency, setEmergency] = useState(initialEmergency);
  const [notes, setNotes] = useState(initialNotes);
  const [copied, setCopied] = useState(false);

  const message = formatBookingMessage({
    name: name.trim() || undefined,
    phone: phone.trim() || undefined,
    vehicleBrand,
    vehicleModel: vehicleModel.trim() || undefined,
    service: emergency ? "24/7 Emergency Flatbed Recovery" : service,
    preferredDate: emergency ? "Immediate Dispatch" : preferredDate || undefined,
    timeSlot: emergency ? "ASAP" : timeSlot,
    pickupRequested: emergency ? false : pickupRequested,
    emergency,
    notes: notes.trim() || undefined,
  });

  const waHref = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.phoneRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked silently
    }
  };

  return (
    <motion.aside
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Concierge Booking"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 32, stiffness: 320 }}
      className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-black/10 bg-white shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between border-b border-black/8 bg-[#faf9f6] px-6 py-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1fa855]/25 bg-[#1fa855]/10 px-2.5 py-1 text-[11px] font-semibold text-[#15803d]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1fa855]" />
            Direct WhatsApp Concierge
          </div>
          <h2 className="mt-2.5 font-[family-name:var(--font-dm-serif)] text-2xl text-[#121216]">
            Reserve Your Bay
          </h2>
          <div className="mt-1 flex items-center gap-2 text-xs text-[#52525e]">
            <span className="font-[family-name:var(--font-space-grotesk)] font-semibold text-[#121216]">
              {SITE_CONTACT.phoneIntl}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded border border-black/10 bg-white px-1.5 py-0.5 text-[11px] text-[#52525e] transition hover:text-[#121216]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#1fa855]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy
                </>
              )}
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking drawer"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/12 bg-white text-[#52525e] transition hover:border-[#c81e27] hover:bg-[#c81e27] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
        {/* Emergency toggle */}
        <button
          type="button"
          onClick={() => setEmergency((prev) => !prev)}
          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
            emergency
              ? "border-[#c81e27] bg-[#c81e27]/8 text-[#121216]"
              : "border-black/10 bg-[#faf9f6] text-[#52525e] hover:border-black/25"
          }`}
        >
          <div className="flex items-center gap-3">
            <ShieldAlert
              className={`h-5 w-5 ${emergency ? "text-[#c81e27]" : "text-[#636370]"}`}
            />
            <div>
              <p className="text-sm font-semibold text-[#121216]">
                Need 24/7 Emergency Recovery?
              </p>
              <p className="text-xs text-[#636370]">
                Flags your chat for immediate flatbed dispatch
              </p>
            </div>
          </div>
          <span
            className={`h-5 w-9 rounded-full p-0.5 transition ${
              emergency ? "bg-[#c81e27]" : "bg-black/15"
            }`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                emergency ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>

        {/* Service */}
        {!emergency && (
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52525e]">
              <Sparkles className="h-3.5 w-3.5 text-[#c81e27]" />
              Service or Package
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] outline-none transition focus:border-[#c81e27] focus:bg-white"
            >
              {!SERVICE_OPTIONS.includes(service) && (
                <option value={service}>{service}</option>
              )}
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Vehicle */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52525e]">
              <Car className="h-3.5 w-3.5 text-[#c81e27]" />
              Vehicle Make
            </label>
            <select
              value={vehicleBrand}
              onChange={(e) => setVehicleBrand(e.target.value)}
              className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] outline-none transition focus:border-[#c81e27] focus:bg-white"
            >
              {BRAND_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
              Model & Year
            </label>
            <input
              type="text"
              value={vehicleModel}
              onChange={(e) => setVehicleModel(e.target.value)}
              placeholder="e.g., C200 AMG 2022"
              className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] placeholder:text-[#868692] outline-none transition focus:border-[#c81e27] focus:bg-white"
            />
          </div>
        </div>

        {/* Date & Time */}
        {!emergency && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52525e]">
                <Calendar className="h-3.5 w-3.5 text-[#c81e27]" />
                Preferred Date
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] outline-none transition focus:border-[#c81e27] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52525e]">
                <Clock className="h-3.5 w-3.5 text-[#c81e27]" />
                Time Window
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] outline-none transition focus:border-[#c81e27] focus:bg-white"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Pickup Toggle */}
        {!emergency && (
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-black/10 bg-[#faf9f6] px-4 py-3 text-sm text-[#3d3d47] transition hover:border-black/20">
            <input
              type="checkbox"
              checked={pickupRequested}
              onChange={(e) => setPickupRequested(e.target.checked)}
              className="h-4 w-4 accent-[#c81e27]"
            />
            <span>Request Colombo door-to-door concierge pickup & drop-off</span>
          </label>
        )}

        {/* Name & Phone */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Kasun Silva"
              className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] placeholder:text-[#868692] outline-none transition focus:border-[#c81e27] focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
              Callback Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="07X XXX XXXX"
              className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] placeholder:text-[#868692] outline-none transition focus:border-[#c81e27] focus:bg-white"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
            Notes / Location Pin Details
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              emergency
                ? "Share your roadside location, vehicle issue, or landmark..."
                : "Any warning lights, noises, or specific requests..."
            }
            className="w-full resize-none rounded-xl border border-black/12 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#121216] placeholder:text-[#868692] outline-none transition focus:border-[#c81e27] focus:bg-white"
          />
        </div>

        {/* Live WhatsApp Message Preview */}
        <div className="rounded-xl border border-[#1fa855]/25 bg-[#eefaf2] p-4">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#15803d]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Live WhatsApp Message Preview
          </div>
          <pre className="whitespace-pre-wrap font-[family-name:var(--font-dm-sans)] text-xs leading-relaxed text-[#143622]">
            {message.replaceAll("*", "")}
          </pre>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="border-t border-black/8 bg-[#faf9f6] px-6 py-4">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1fa855] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1fa855]/20 transition hover:bg-[#199249] active:scale-[0.99]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Send to WhatsApp ({SITE_CONTACT.phoneLocal})</span>
          <ExternalLink className="h-4 w-4 opacity-80" />
        </a>
        <p className="mt-2.5 text-center text-[11px] text-[#6e6e7a]">
          Average concierge reply under 5 minutes during service hours · 24/7 for emergencies.
        </p>
      </div>
    </motion.aside>
  );
}
