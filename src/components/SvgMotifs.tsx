"use client";

import React from "react";

/**
 * 1. Soundwave-to-Thread Section Divider
 */
export function SoundwaveDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full flex items-center justify-center py-4 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 520 34"
        fill="none"
        className="w-full max-w-md h-8 overflow-visible"
      >
        <path
          d="M 24 17 L 194 17"
          stroke="var(--accent-line)"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M 204 17 C 212 17, 215 11, 220 11 C 225 11, 228 23, 233 23 C 238 23, 241 7, 247 7 C 253 7, 256 27, 260 27 C 264 27, 267 7, 273 7 C 279 7, 282 23, 287 23 C 292 23, 295 11, 300 11 C 305 11, 308 17, 316 17"
          stroke="var(--accent-line)"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M 326 17 L 496 17"
          stroke="var(--accent-line)"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <circle cx="199" cy="17" r="1.8" fill="var(--accent-line)" fillOpacity="0.7" />
        <circle cx="321" cy="17" r="1.8" fill="var(--accent-line)" fillOpacity="0.7" />
      </svg>
    </div>
  );
}

/**
 * 2. Soft Curved Botanical Corner Flourishes (Matches rounded-[28px] / rounded-[32px] cards!)
 */
export function CornerFlourishes({
  insetClass = "-inset-2.5",
}: {
  insetClass?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute ${insetClass} z-10`}
      aria-hidden="true"
    >
      {/* Top-Left */}
      <svg viewBox="0 0 44 44" fill="none" className="absolute top-0 left-0 w-9 h-9">
        <path
          d="M 2 38 L 2 22 C 2 10, 10 2, 22 2 L 38 2"
          stroke="var(--accent-line)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="1.4" fill="var(--accent-line)" fillOpacity="0.8" />
      </svg>
      {/* Top-Right */}
      <svg viewBox="0 0 44 44" fill="none" className="absolute top-0 right-0 w-9 h-9 -scale-x-100">
        <path
          d="M 2 38 L 2 22 C 2 10, 10 2, 22 2 L 38 2"
          stroke="var(--accent-line)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="1.4" fill="var(--accent-line)" fillOpacity="0.8" />
      </svg>
      {/* Bottom-Left */}
      <svg viewBox="0 0 44 44" fill="none" className="absolute bottom-0 left-0 w-9 h-9 -scale-y-100">
        <path
          d="M 2 38 L 2 22 C 2 10, 10 2, 22 2 L 38 2"
          stroke="var(--accent-line)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="1.4" fill="var(--accent-line)" fillOpacity="0.8" />
      </svg>
      {/* Bottom-Right */}
      <svg viewBox="0 0 44 44" fill="none" className="absolute bottom-0 right-0 w-9 h-9 -scale-x-100 -scale-y-100">
        <path
          d="M 2 38 L 2 22 C 2 10, 10 2, 22 2 L 38 2"
          stroke="var(--accent-line)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="1.4" fill="var(--accent-line)" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

/**
 * 3. Soft Arched Portrait SVG Trace + Flowing Soundwave Thread Cue
 */
export function ArchedPortraitOverlay() {
  return (
    <svg
      viewBox="0 0 420 560"
      fill="none"
      className="pointer-events-none absolute -inset-3 sm:-inset-4 w-[calc(100%+1.5rem)] sm:w-[calc(100%+2rem)] h-[calc(100%+1.5rem)] sm:h-[calc(100%+2rem)] z-20 overflow-visible"
      aria-hidden="true"
    >
      {/* Outer soft arch with gently rounded base */}
      <path
        d="M 14 522 L 14 212 C 14 96, 102 10, 210 10 C 318 10, 406 96, 406 212 L 406 522 Q 406 548 380 548 L 40 548 Q 14 548 14 522 Z"
        stroke="var(--accent-line)"
        strokeWidth="1.3"
        strokeOpacity="0.82"
      />

      {/* Inner whisper crown arc */}
      <path
        d="M 40 192 C 48 100, 122 26, 210 26 C 298 26, 372 100, 380 192"
        stroke="var(--accent-line)"
        strokeWidth="0.9"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />

      {/* Soundwave thread emerging near her microphone */}
      <path
        d="M 14 278 C -4 278, -8 264, -15 264 C -22 264, -26 292, -33 292 C -40 292, -44 258, -51 258 C -58 258, -63 296, -70 296 C -77 296, -82 278, -98 278"
        stroke="var(--accent-line)"
        strokeWidth="1.3"
        strokeOpacity="0.72"
        strokeLinecap="round"
        className="hidden lg:block"
      />

      <circle cx="210" cy="10" r="3" fill="#FAF8F5" stroke="var(--accent-line)" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * 4. Clean Instagram Icon
 */
export function InstagramIcon({
  className = "w-4 h-4",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
