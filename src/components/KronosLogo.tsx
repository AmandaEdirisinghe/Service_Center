import React from "react";

interface KronosLogoProps {
  compact?: boolean;
  inverted?: boolean;
  className?: string;
}

export function KronosLogo({
  compact = false,
  inverted = false,
  className = "",
}: KronosLogoProps) {
  const strokePrimary = inverted ? "#F4F3EF" : "#121216";
  const frameStroke = inverted ? "rgba(244,243,239,0.3)" : "rgba(18,18,22,0.22)";
  const bgFill = inverted ? "#111115" : "#FFFFFF";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9"
          aria-hidden="true"
        >
          {/* Outer chamfered octagon */}
          <path
            d="M12.5 2H27.5L38 12.5V27.5L27.5 38H12.5L2 27.5V12.5L12.5 2Z"
            stroke={frameStroke}
            strokeWidth="1.25"
            fill={bgFill}
          />
          {/* Inner dial tick accent */}
          <path
            d="M14.5 6H25.5L34 14.5V25.5L25.5 34H14.5L6 25.5V14.5L14.5 6Z"
            stroke="rgba(200,30,39,0.42)"
            strokeWidth="0.9"
          />
          {/* Stylized sharp K apex mark */}
          <path
            d="M14 11V29"
            stroke={strokePrimary}
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M27 11L16.5 20L27 29"
            stroke={strokePrimary}
            strokeWidth="2.4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* Crimson precision needle point */}
          <path d="M20 4.5L22.2 8.2H17.8L20 4.5Z" fill="#C81E27" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-space-grotesk)] text-[17px] font-bold tracking-[0.22em] ${
              inverted ? "text-white" : "text-[#121216]"
            }`}
          >
            KRONOS
          </span>
          <span
            className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.34em] ${
              inverted ? "text-white/70" : "text-[#636370]"
            }`}
          >
            Autohaus
          </span>
        </div>
      )}
    </div>
  );
}
