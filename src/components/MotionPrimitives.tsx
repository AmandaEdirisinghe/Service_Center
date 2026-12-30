"use client";

import React from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 24, className = "" }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  italicAccent?: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  italicAccent,
  description,
  align = "left",
  as = "h2",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const Tag = as;
  return (
    <Reveal className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <div
        className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#c81e27] ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-6 bg-[#c81e27]" />
        <span>{eyebrow}</span>
      </div>
      <Tag className="mt-4 font-[family-name:var(--font-dm-sans)] text-3xl font-semibold tracking-tight text-[#121216] sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
        {title}{" "}
        {italicAccent && (
          <span className="font-[family-name:var(--font-dm-serif)] font-normal italic text-[#121216]">
            {italicAccent}
          </span>
        )}
      </Tag>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#52525e] sm:text-base">{description}</p>
      )}
    </Reveal>
  );
}
