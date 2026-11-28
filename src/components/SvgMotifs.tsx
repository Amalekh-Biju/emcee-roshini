"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * 1. Soundwave-to-Thread Ornament
 */
export function SoundwaveDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full flex items-center justify-center py-4 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 520 32"
        fill="none"
        className="w-full max-w-md h-7 overflow-visible"
      >
        <line
          x1="20"
          y1="16"
          x2="195"
          y2="16"
          stroke="var(--accent-line)"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <path
          d="M 205 16 C 213 16, 216 11, 221 11 C 226 11, 229 21, 234 21 C 239 21, 242 7, 248 7 C 254 7, 257 25, 260 25 C 263 25, 266 7, 272 7 C 278 7, 281 21, 286 21 C 291 21, 294 11, 299 11 C 304 11, 307 16, 315 16"
          stroke="var(--accent-line)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="325"
          y1="16"
          x2="500"
          y2="16"
          stroke="var(--accent-line)"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <path
          d="M 200 13.5 L 202.5 16 L 200 18.5 L 197.5 16 Z"
          fill="var(--accent-line)"
        />
        <path
          d="M 320 13.5 L 322.5 16 L 320 18.5 L 317.5 16 Z"
          fill="var(--accent-line)"
        />
      </svg>
    </div>
  );
}

/**
 * 2. Crisp Stationery Corner Ticks (Sharp architectural ticks — no SaaS rounded corners)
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
      <svg viewBox="0 0 28 28" fill="none" className="absolute top-0 left-0 w-6 h-6">
        <path d="M 0.75 24 L 0.75 0.75 L 24 0.75" stroke="var(--accent-line)" strokeWidth="1.1" />
        <circle cx="4.5" cy="4.5" r="1" fill="var(--accent-line)" />
      </svg>
      {/* Top-Right */}
      <svg viewBox="0 0 28 28" fill="none" className="absolute top-0 right-0 w-6 h-6 -scale-x-100">
        <path d="M 0.75 24 L 0.75 0.75 L 24 0.75" stroke="var(--accent-line)" strokeWidth="1.1" />
        <circle cx="4.5" cy="4.5" r="1" fill="var(--accent-line)" />
      </svg>
      {/* Bottom-Left */}
      <svg viewBox="0 0 28 28" fill="none" className="absolute bottom-0 left-0 w-6 h-6 -scale-y-100">
        <path d="M 0.75 24 L 0.75 0.75 L 24 0.75" stroke="var(--accent-line)" strokeWidth="1.1" />
        <circle cx="4.5" cy="4.5" r="1" fill="var(--accent-line)" />
      </svg>
      {/* Bottom-Right */}
      <svg viewBox="0 0 28 28" fill="none" className="absolute bottom-0 right-0 w-6 h-6 -scale-x-100 -scale-y-100">
        <path d="M 0.75 24 L 0.75 0.75 L 24 0.75" stroke="var(--accent-line)" strokeWidth="1.1" />
        <circle cx="4.5" cy="4.5" r="1" fill="var(--accent-line)" />
      </svg>
    </div>
  );
}

/**
 * 3. Die-Cut Cathedral Arch Portrait Frame (Sharp bottom corners like printed stationery)
 */
export function ArchedPortraitOverlay() {
  return (
    <svg
      viewBox="0 0 420 560"
      fill="none"
      className="pointer-events-none absolute -inset-3 sm:-inset-3.5 w-[calc(100%+1.5rem)] sm:w-[calc(100%+1.75rem)] h-[calc(100%+1.5rem)] sm:h-[calc(100%+1.75rem)] z-20 overflow-visible"
      aria-hidden="true"
    >
      <motion.path
        d="M 12 550 L 12 210 C 12 95, 100 10, 210 10 C 320 10, 408 95, 408 210 L 408 550 Z"
        stroke="var(--accent-line)"
        strokeWidth="1.15"
        strokeOpacity="0.82"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      />

      {/* Acoustic ripple near microphone */}
      <motion.path
        d="M 12 284 C -4 284, -8 274, -14 274 C -20 274, -24 294, -30 294 C -36 294, -40 268, -46 268 C -52 268, -56 298, -62 298 C -68 298, -72 284, -88 284"
        stroke="var(--accent-line)"
        strokeWidth="1.1"
        strokeOpacity="0.65"
        strokeLinecap="round"
        className="hidden lg:block"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
      />

      {/* Crown diamond */}
      <path
        d="M 210 3 L 213.5 10 L 210 17 L 206.5 10 Z"
        fill="#FAF8F5"
        stroke="var(--accent-line)"
        strokeWidth="1.05"
      />
    </svg>
  );
}

/**
 * 4. Fine-Line Instagram Icon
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
      strokeWidth="1.6"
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
