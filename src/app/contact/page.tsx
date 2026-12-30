"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldAlert,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useBooking } from "@/components/BookingContext";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const { openBooking } = useBooking();
  const [name, setName] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [topic, setTopic] = useState("General Service Booking");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const compiledText = [
    `Hello *Kronos Autohaus* (${topic}),`,
    name ? `• *Name:* ${name}` : null,
    vehicle ? `• *Vehicle:* ${vehicle}` : null,
    message ? `• *Details:* ${message}` : null,
    "",
    "Please get back to me at your earliest convenience.",
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.phoneRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore silently
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f5f1] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Concierge Desk"
          title="Connect with us"
          italicAccent="directly on WhatsApp."
          description="No hold music or ticketing delays. Speak straight with a master service advisor at our Nawala atelier via 076 777 3029."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal className="rounded-3xl border border-[#1fa855]/25 bg-gradient-to-br from-[#eefaf2] to-white p-7 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1fa855]/12 px-3 py-1 text-[11px] font-semibold text-[#15803d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1fa855]" />
                Primary WhatsApp Concierge
              </div>
              <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[#121216]">
                {SITE_CONTACT.phoneLocal}
              </p>
              <p className="mt-1 text-xs text-[#52525e]">
                International: {SITE_CONTACT.phoneIntl}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Kronos Autohaus! I would like to speak with a service advisor."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#199249]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Open WhatsApp Chat</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-medium text-[#121216] transition hover:bg-black/5"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1fa855]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Number
                    </>
                  )}
                </button>
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="space-y-4 rounded-3xl border border-black/10 bg-white p-7 text-sm text-[#52525e] shadow-sm"
            >
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#c81e27]" />
                <div>
                  <p className="font-semibold text-[#121216]">Atelier Address</p>
                  <p className="mt-0.5 text-xs leading-relaxed">{SITE_CONTACT.address}</p>
                  <p className="mt-1 text-[11px] text-[#70707c]">
                    Fictional demonstration location for showcase purposes
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 border-t border-black/8 pt-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#c81e27]" />
                <div>
                  <p className="font-semibold text-[#121216]">Service Hours</p>
                  <p className="mt-0.5 text-xs">{SITE_CONTACT.hoursWeekday}</p>
                  <p className="text-xs text-[#70707c]">{SITE_CONTACT.hoursSunday}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 border-t border-black/8 pt-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#c81e27]" />
                <div>
                  <p className="font-semibold text-[#121216]">Email Inquiries</p>
                  <a
                    href={`mailto:${SITE_CONTACT.email}`}
                    className="mt-0.5 block text-xs hover:text-[#c81e27]"
                  >
                    {SITE_CONTACT.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5 border-t border-black/8 pt-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#c81e27]" />
                <div>
                  <p className="font-semibold text-[#121216]">Direct Voice Line</p>
                  <a
                    href={`tel:${SITE_CONTACT.phoneRaw}`}
                    className="mt-0.5 block font-[family-name:var(--font-space-grotesk)] text-xs font-semibold text-[#121216] hover:text-[#c81e27]"
                  >
                    {SITE_CONTACT.phoneIntl}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.14}
              className="flex items-center justify-between gap-4 rounded-3xl border border-[#c81e27]/25 bg-[#c81e27]/[0.06] p-6"
            >
              <div className="flex items-center gap-3.5">
                <ShieldAlert className="h-6 w-6 shrink-0 text-[#c81e27]" />
                <div>
                  <p className="text-sm font-semibold text-[#121216]">Need Emergency Recovery?</p>
                  <p className="text-xs text-[#52525e]">24/7 hydraulic flatbed dispatch</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openBooking({ emergency: true })}
                className="shrink-0 rounded-full bg-[#c81e27] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#a91820]"
              >
                Dispatch
              </button>
            </Reveal>
          </div>

          {/* Right WhatsApp Composer Form */}
          <Reveal
            delay={0.1}
            className="rounded-3xl border border-black/10 bg-white p-7 shadow-[0_18px_50px_-30px_rgba(18,18,22,0.12)] sm:p-10 lg:col-span-7"
          >
            <h2 className="font-[family-name:var(--font-dm-serif)] text-3xl text-[#121216]">
              Compose Your Inquiry
            </h2>
            <p className="mt-2 text-sm text-[#52525e]">
              Fill in the quick details below and launch a pre-formatted chat straight to{" "}
              <strong className="text-[#121216]">{SITE_CONTACT.phoneLocal}</strong>.
            </p>

            <div className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Shehan Fernando"
                    className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3 text-sm text-[#121216] placeholder:text-[#868692] outline-none transition focus:border-[#c81e27] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
                    Vehicle Make & Model
                  </label>
                  <input
                    type="text"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="e.g., BMW X5 xDrive40i"
                    className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3 text-sm text-[#121216] placeholder:text-[#868692] outline-none transition focus:border-[#c81e27] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
                  Inquiry Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3 text-sm text-[#121216] outline-none transition focus:border-[#c81e27] focus:bg-white"
                >
                  <option>General Service Booking</option>
                  <option>EV / Hybrid Diagnostic Scan</option>
                  <option>Bodywork & Paint Estimate</option>
                  <option>Ceramic Coating / Detailing</option>
                  <option>Pre-Purchase Vehicle Inspection</option>
                  <option>24/7 Flatbed Recovery</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525e]">
                  Message Details
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your vehicle, preferred date, or any specific issue..."
                  className="w-full resize-none rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3 text-sm text-[#121216] placeholder:text-[#868692] outline-none transition focus:border-[#c81e27] focus:bg-white"
                />
              </div>

              <a
                href={buildWhatsAppUrl(compiledText)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1fa855] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#1fa855]/20 transition hover:bg-[#199249]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Send Message via WhatsApp ({SITE_CONTACT.phoneLocal})</span>
                <ExternalLink className="h-4 w-4 opacity-80" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
