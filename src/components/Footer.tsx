"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Clock, Mail, Phone } from "lucide-react";
import { KronosLogo } from "./KronosLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useBooking } from "./BookingContext";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer className="relative overflow-hidden border-t border-black/10 bg-[#eceae4] pt-20 pb-10">
      {/* Subtle top glow */}
      <div
        aria-hidden="true"
        className="crimson-halo pointer-events-none absolute -top-44 left-1/2 h-96 w-[760px] -translate-x-1/2 opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <KronosLogo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#52525e]">
              Colombo&apos;s private automotive engineering atelier for European grand tourers,
              luxury SUVs, hybrids, and electric vehicles. Zero guesswork. Factory-spec care.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  "Hello Kronos Autohaus! I would like to book a vehicle service."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#199249]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp {SITE_CONTACT.phoneLocal}
              </a>
              <button
                type="button"
                onClick={() => openBooking({ emergency: true })}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#c81e27]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#121216] transition hover:border-[#c81e27] hover:bg-[#c81e27]/8"
              >
                24/7 Recovery
                <ArrowUpRight className="h-3.5 w-3.5 text-[#c81e27]" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#121216]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#52525e]">
              {[
                { href: "/", label: "Atelier Home" },
                { href: "/services", label: "All Services" },
                { href: "/diagnostics", label: "Diagnostics Lab" },
                { href: "/packages", label: "Packages & Quote" },
                { href: "/gallery", label: "Studio Gallery" },
                { href: "/contact", label: "Contact & Dispatch" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-[#c81e27]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#121216]">
              Core Disciplines
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#52525e]">
              {[
                "Mechanical Repairs & Overhauls",
                "EV & Hybrid Battery Analytics",
                "Downdraft Bodywork & Paint",
                "Ceramic Shield & Correction",
                "Synthetic Lubrication Program",
                "24/7 Flatbed Recovery Fleet",
              ].map((svc) => (
                <li key={svc}>
                  <Link href="/services" className="transition hover:text-[#c81e27]">
                    {svc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#121216]">
              Concierge Desk
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#52525e]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c81e27]" />
                <span>{SITE_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#c81e27]" />
                <a
                  href={`tel:${SITE_CONTACT.phoneRaw}`}
                  className="font-[family-name:var(--font-space-grotesk)] font-semibold text-[#121216] transition hover:text-[#c81e27]"
                >
                  {SITE_CONTACT.phoneIntl}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#c81e27]" />
                <a href={`mailto:${SITE_CONTACT.email}`} className="transition hover:text-[#c81e27]">
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#c81e27]" />
                <div>
                  <p>{SITE_CONTACT.hoursWeekday}</p>
                  <p className="text-xs text-[#6f6f7a]">{SITE_CONTACT.hoursSunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Subtle Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden border-t border-black/10 pt-6 pb-2 text-center"
        >
          <span className="block font-[family-name:var(--font-space-grotesk)] text-[clamp(3.2rem,14vw,12rem)] font-bold leading-none tracking-[0.14em] text-[#121216]/[0.05]">
            KRONOS
          </span>
        </div>

        {/* Copyright */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-6 pb-16 text-xs text-[#636370] sm:flex-row sm:pb-2 sm:pr-48">
          <p>© 2026 Kronos Autohaus (Pvt) Ltd. Fictional demonstration brand.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1fa855]" />
            <span>WhatsApp Concierge · {SITE_CONTACT.phoneLocal}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
