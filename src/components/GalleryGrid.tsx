"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/data";

const CATEGORIES = [
  "All",
  "Atelier",
  "Mechanical",
  "Diagnostics",
  "Bodywork",
  "Detailing",
  "Hospitality",
  "Recovery",
];

export function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const selected = GALLERY_ITEMS.find((item) => item.id === selectedId) ?? null;

  return (
    <div>
      {/* Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = cat === filter;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                active
                  ? "border-[#c81e27] bg-[#c81e27] text-white shadow-sm"
                  : "border-black/12 bg-white text-[#52525e] hover:border-[#c81e27]/45 hover:text-[#121216]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {visible.map((item) => (
          <motion.button
            layout
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`group relative overflow-hidden rounded-2xl border border-black/10 bg-[#121216] text-left shadow-md shadow-black/[0.06] transition hover:border-[#c81e27]/50 ${
              filter === "All" ? item.span : ""
            } ${
              filter === "All" && item.span === "md:col-span-3"
                ? "aspect-[16/9] md:aspect-[21/9]"
                : "aspect-[4/3] md:aspect-[16/10]"
            }`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08080a]/90 via-[#08080a]/20 to-transparent" />
            <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff5c65]">
                {item.category}
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-dm-serif)] text-xl text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1.5 max-w-lg text-xs text-white/80">{item.caption}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-black/15 bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition hover:border-[#c81e27] hover:bg-[#c81e27]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/9] w-full bg-[#121216]">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-2 bg-white p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c81e27]">
                    {selected.category}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-dm-serif)] text-2xl text-[#121216]">
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#52525e]">{selected.caption}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
