"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, ShieldAlert, Wrench } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useBooking } from "./BookingContext";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [expanded, setExpanded] = useState(false);
  const { openBooking } = useBooking();

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="w-72 overflow-hidden rounded-2xl border border-black/12 bg-white shadow-2xl shadow-black/15"
          >
            <div className="flex items-center justify-between border-b border-black/8 bg-[#eefaf2] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1fa855] text-white">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#121216]">Kronos Concierge</p>
                  <p className="text-[11px] font-medium text-[#15803d]">
                    Online · {SITE_CONTACT.phoneLocal}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close quick chat"
                className="rounded-full p-1 text-[#52525e] hover:bg-black/5 hover:text-[#121216]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-2 p-3">
              <a
                href={buildWhatsAppUrl(
                  "Hello Kronos Autohaus! I would like to inquire about vehicle servicing and pricing."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-black/8 bg-[#faf9f6] px-3 py-2.5 text-xs font-medium text-[#121216] transition hover:border-[#1fa855]/40 hover:bg-[#eefaf2]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#1fa855]" />
                <span>Chat directly on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                  openBooking();
                }}
                className="flex w-full items-center gap-3 rounded-xl border border-black/8 bg-[#faf9f6] px-3 py-2.5 text-left text-xs font-medium text-[#121216] transition hover:border-black/20 hover:bg-black/[0.03]"
              >
                <Wrench className="h-4 w-4 shrink-0 text-[#52525e]" />
                <span>Book a service bay appointment</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                  openBooking({ emergency: true });
                }}
                className="flex w-full items-center gap-3 rounded-xl border border-[#c81e27]/25 bg-[#c81e27]/6 px-3 py-2.5 text-left text-xs font-semibold text-[#c81e27] transition hover:bg-[#c81e27]/12"
              >
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#c81e27]" />
                <span>24/7 Emergency flatbed recovery</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        {!expanded && (
          <span
            aria-hidden="true"
            className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#25d366]/45"
          />
        )}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label="Open WhatsApp Concierge"
          className="relative flex items-center gap-2.5 rounded-full bg-[#1fa855] px-4 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#1fa855]/30 transition hover:scale-105 hover:bg-[#199249] active:scale-95"
        >
          {expanded ? (
            <X className="h-5 w-5" />
          ) : (
            <>
              <WhatsAppIcon className="h-5 w-5" />
              <span className="hidden pr-1 sm:inline">{SITE_CONTACT.phoneLocal}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
