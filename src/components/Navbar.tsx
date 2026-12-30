"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { KronosLogo } from "./KronosLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useBooking } from "./BookingContext";
import { SITE_CONTACT } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Atelier" },
  { href: "/services", label: "Services" },
  { href: "/diagnostics", label: "Diagnostics" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-black/10 bg-[#f6f5f1]/94 py-3 shadow-sm shadow-black/[0.04] backdrop-blur-xl"
            : "border-b border-black/6 bg-[#f6f5f1]/88 py-4 backdrop-blur-lg"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="shrink-0">
            <KronosLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-black/8 bg-white/85 px-2 py-1.5 shadow-sm shadow-black/[0.03] lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-[#c81e27]"
                      : "text-[#52525e] hover:text-[#121216]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#c81e27]/20 bg-[#c81e27]/8"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:${SITE_CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#42424d] transition hover:text-[#c81e27]"
            >
              <Phone className="h-3.5 w-3.5 text-[#c81e27]" />
              <span className="font-[family-name:var(--font-space-grotesk)] font-semibold">
                {SITE_CONTACT.phoneLocal}
              </span>
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="group inline-flex items-center gap-2 rounded-full bg-[#c81e27] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-md shadow-[#c81e27]/20 transition hover:bg-[#a91820]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Book Now</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c81e27] px-3.5 py-2 text-xs font-semibold text-white"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Book</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white text-[#121216]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#f6f5f1]/98 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`border-b border-black/10 py-4 font-[family-name:var(--font-dm-serif)] text-3xl transition ${
                      isActive ? "text-[#c81e27]" : "text-[#121216] hover:text-[#c81e27]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking();
                }}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1fa855] px-5 py-3.5 text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp · {SITE_CONTACT.phoneLocal}
              </button>
              <p className="text-center text-xs text-[#636370]">{SITE_CONTACT.address}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
