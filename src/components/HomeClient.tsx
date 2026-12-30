"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Star,
  ShieldAlert,
  Clock,
  Coffee,
  Camera,
  CheckCircle2,
  Phone,
} from "lucide-react";
import {
  SERVICES,
  MARQUES,
  PROCESS_STEPS,
  TESTIMONIALS,
  STATS,
} from "@/lib/data";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useBooking } from "./BookingContext";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { DiagnosticsLab } from "./DiagnosticsLab";
import { QuoteEstimator } from "./QuoteEstimator";

export function HomeClient() {
  const { openBooking } = useBooking();

  return (
    <div className="relative overflow-x-clip bg-[#f6f5f1] text-[#121216]">
      {/* 1. EDITORIAL ARCHITECTURAL HERO */}
      <section className="relative w-full pt-24 pb-8 lg:pt-28 lg:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-black/10 bg-[#111115] shadow-[0_32px_80px_-34px_rgba(18,18,22,0.38)] sm:rounded-[36px]">
            {/* Background studio coupe image */}
            <motion.div
              initial={{ scale: 1.06, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src="/images/hero-car.jpg"
                alt="Kronos Autohaus luxury sports coupe inside service atelier"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[74%_center] lg:object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/95 via-[#0a0a0c]/78 to-[#0a0a0c]/22" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/88 via-transparent to-[#0a0a0c]/25" />
            </motion.div>

            <div className="relative z-10 flex min-h-[580px] flex-col justify-between p-7 sm:p-12 lg:min-h-[650px] lg:p-16">
              <div className="max-w-2xl pt-4 lg:pt-8">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ef3a43]" />
                  <span>Colombo&apos;s Private Automotive Atelier</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 font-[family-name:var(--font-dm-sans)] text-[clamp(2.4rem,5.4vw,4.7rem)] font-semibold leading-[1.04] tracking-tight text-white"
                >
                  Engineered for{" "}
                  <span className="font-[family-name:var(--font-dm-serif)] font-normal italic text-[#f7f6f2]">
                    unrivaled
                  </span>{" "}
                  care.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.22 }}
                  className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg"
                >
                  Dealer-level mechanical engineering, high-voltage EV diagnostics,
                  downdraft paint restoration, and ceramic protection—backed by instant
                  photo updates directly on WhatsApp.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-6 py-3.5 text-sm font-semibold text-[#06180d] shadow-xl shadow-black/25 transition hover:bg-[#32e174]"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    <span>WhatsApp {SITE_CONTACT.phoneLocal}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-white hover:bg-white/20"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>

              {/* Crisp Stats Strip inside Hero Foot */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.42 }}
                className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-7 sm:grid-cols-4"
              >
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/70">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MARQUES MARQUEE STRIP */}
      <section className="relative overflow-hidden border-y border-black/8 bg-[#eceae4] py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#eceae4] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#eceae4] to-transparent" />
        <div className="animate-marquee flex items-center gap-12 pr-12">
          {[...MARQUES, ...MARQUES].map((brand, idx) => (
            <span
              key={`${brand}-${idx}`}
              className="whitespace-nowrap font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.3em] text-[#121216]/45 transition hover:text-[#c81e27]"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* 3. SIGNATURE SERVICES BENTO GRID */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Core Disciplines"
              title="Comprehensive care,"
              italicAccent="executed flawlessly."
              description="Six specialized engineering bays under one roof—built to preserve factory performance, structural integrity, and showroom depth."
            />
            <Reveal delay={0.12}>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#121216] transition hover:text-[#c81e27]"
              >
                <span>View Full Service Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <Reveal
                key={svc.id}
                delay={idx * 0.05}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_14px_40px_-24px_rgba(18,18,22,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c81e27]/40 hover:shadow-[0_26px_60px_-26px_rgba(200,30,39,0.2)]"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121216]">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/25 bg-[#121216]/75 px-3 py-1 backdrop-blur-md">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-bold text-[#ff5e66]">
                      {svc.code}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/95">
                      {svc.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-dm-serif)] text-2xl leading-snug text-[#121216]">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525e]">
                      {svc.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6e6e7a]">
                        From LKR {svc.startingPriceLkr.toLocaleString("en-US")}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[#3d3d47]">
                        <Clock className="h-3 w-3 text-[#c81e27]" />
                        {svc.duration}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          service: svc.title,
                          emergency: svc.category === "recovery",
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-[#f6f5f1] px-4 py-2 text-xs font-semibold text-[#121216] transition hover:border-[#c81e27] hover:bg-[#c81e27] hover:text-white"
                    >
                      <span>Book</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE DIAGNOSTICS LAB */}
      <section className="relative border-y border-black/8 bg-[#eceae4] py-24 lg:py-32">
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Diagnostic Intelligence"
              title="Dealer-level telemetry"
              italicAccent="without the dealership wait."
              description="Switch between our four core diagnostic suites to preview what our shielded electronic bays inspect on your vehicle."
            />
            <Reveal delay={0.1}>
              <Link
                href="/diagnostics"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#121216] transition hover:text-[#c81e27]"
              >
                <span>Open Diagnostics Hub</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal>
            <DiagnosticsLab />
          </Reveal>
        </div>
      </section>

      {/* 5. ATELIER LOUNGE + 4-STEP PROCESS */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Image side */}
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#121216] shadow-[0_24px_60px_-30px_rgba(18,18,22,0.28)]">
                <div className="relative aspect-[16/11] w-full">
                  <Image
                    src="/images/lounge-facility.jpg"
                    alt="Kronos Autohaus private client espresso lounge overlooking service bays"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/65 px-3.5 py-1.5 text-xs text-white backdrop-blur-md">
                    <Coffee className="h-3.5 w-3.5 text-[#ff5e66]" />
                    Private Espresso Lounge
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/65 px-3.5 py-1.5 text-xs text-white backdrop-blur-md">
                    <Camera className="h-3.5 w-3.5 text-[#ff5e66]" />
                    WhatsApp Bay Photo Updates
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Process side */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="The Kronos Standard"
                title="Transparent craft from"
                italicAccent="intake to handover."
                description="No vague quotes, no waiting in the dark. Every appointment runs on a calm, documented four-step rhythm."
              />

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROCESS_STEPS.map((item, idx) => (
                  <Reveal
                    key={item.step}
                    delay={idx * 0.06}
                    className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm shadow-black/[0.03] transition hover:border-[#c81e27]/40"
                  >
                    <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.2em] text-[#c81e27]">
                      {item.step}
                    </span>
                    <h3 className="mt-2.5 text-base font-semibold text-[#121216]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52525e]">
                      {item.desc}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE QUOTE ESTIMATOR */}
      <section className="relative border-y border-black/8 bg-[#eceae4] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Instant Estimator"
            title="Build your service quote"
            italicAccent="in seconds."
            description="Select your vehicle class, preferred tier, and add-ons to preview realistic LKR estimates—then dispatch directly to our WhatsApp desk (076 777 3029)."
            align="center"
            className="mb-14"
          />
          <Reveal>
            <QuoteEstimator />
          </Reveal>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Owner Impressions"
            title="Trusted by discerning"
            italicAccent="drivers across Colombo."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal
                key={t.name}
                delay={idx * 0.08}
                className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 shadow-[0_14px_40px_-28px_rgba(18,18,22,0.14)] transition hover:border-[#c81e27]/35"
              >
                <div>
                  <div className="flex gap-1 text-[#c81e27]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 font-[family-name:var(--font-dm-serif)] text-xl leading-relaxed text-[#121216]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-7 border-t border-black/8 pt-4">
                  <p className="text-sm font-semibold text-[#121216]">{t.name}</p>
                  <p className="mt-0.5 text-xs text-[#636370]">{t.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 24/7 EMERGENCY RECOVERY BANNER */}
      <section className="relative mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-black/10 shadow-[0_30px_70px_-30px_rgba(18,18,22,0.35)]">
            <div className="absolute inset-0 bg-[#0d0d11]">
              <Image
                src="/images/recovery-tow.jpg"
                alt="24/7 hydraulic flatbed emergency vehicle recovery at night"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/95 via-[#0a0a0c]/86 to-[#3d0002]/55" />
            </div>

            <div className="relative z-10 flex flex-col justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-16">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#ef3a43]/50 bg-[#c81e27]/25 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                  <ShieldAlert className="h-3.5 w-3.5 text-[#ff6c73]" />
                  24 / 7 Flatbed Recovery
                </div>
                <h2 className="mt-5 font-[family-name:var(--font-dm-sans)] text-3xl font-semibold text-white sm:text-4xl">
                  Stranded? We dispatch within{" "}
                  <span className="font-[family-name:var(--font-dm-serif)] font-normal italic">
                    45 minutes.
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  Zero-angle hydraulic loading engineered for lowered coupes, luxury SUVs,
                  and AWD electric vehicles. Drop your live WhatsApp pin to{" "}
                  <strong className="text-white">{SITE_CONTACT.phoneLocal}</strong>.
                </p>
                <div className="mt-5 flex flex-wrap gap-4 text-xs text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#25d366]" /> Soft-strap EV safe
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#25d366]" /> Island-wide transport
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => openBooking({ emergency: true })}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c81e27] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-xl shadow-black/30 transition hover:bg-[#e12630]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  <span>Request Recovery Now</span>
                </button>
                <a
                  href={`tel:${SITE_CONTACT.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/45 px-7 py-3.5 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-white backdrop-blur-md transition hover:border-white"
                >
                  <Phone className="h-4 w-4 text-[#ff6c73]" />
                  <span>{SITE_CONTACT.phoneLocal}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9. FINAL CONVERSION BAND */}
      <section className="relative border-t border-black/8 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#c81e27]">
              Ready When You Are
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-dm-sans)] text-3xl font-semibold text-[#121216] sm:text-5xl">
              Give your vehicle the{" "}
              <span className="font-[family-name:var(--font-dm-serif)] font-normal italic">
                attention
              </span>{" "}
              it deserves.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-[#52525e] sm:text-base">
              Skip automated call centers. Message our Colombo service desk directly on
              WhatsApp for transparent quotes and priority bay slots.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  "Hello Kronos Autohaus! I'd like to schedule a service or consultation for my car."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1fa855] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#1fa855]/25 transition hover:bg-[#199249]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Chat on WhatsApp · {SITE_CONTACT.phoneLocal}</span>
              </a>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#f6f5f1] px-7 py-4 text-sm font-medium text-[#121216] transition hover:border-[#c81e27] hover:text-[#c81e27]"
              >
                <span>Compare Packages</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
