"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * 1. Soundwave-to-Thread Section Divider
 * Delicate 1.2px hairline that blossoms into a gentle acoustic voice wave at center.
 */
export function SoundwaveDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full flex items-center justify-center py-6 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 36"
        fill="none"
        className="w-full max-w-xl h-8 overflow-visible"
      >
        {/* Left delicate thread */}
        <motion.path
          d="M 10 18 L 236 18"
          stroke="var(--accent-line)"
          strokeWidth="1"
          strokeOpacity="0.52"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Center acoustic voice-wave motif */}
        <motion.path
          d="M 244 18 C 252 18, 254 13, 258 13 C 262 13, 264 23, 268 23 C 273 23, 275 9, 280 9 C 285 9, 288 27, 293 27 C 298 27, 301 5, 307 5 C 313 5, 316 31, 320 31 C 324 31, 327 5, 333 5 C 339 5, 342 27, 347 27 C 352 27, 355 9, 360 9 C 365 9, 367 23, 372 23 C 376 23, 378 13, 382 13 C 386 13, 388 18, 396 18"
          stroke="var(--accent-line)"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Right delicate thread */}
        <motion.path
          d="M 630 18 L 404 18"
          stroke="var(--accent-line)"
          strokeWidth="1"
          strokeOpacity="0.52"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Tiny diamond terminals */}
        <circle cx="239" cy="18" r="1.6" fill="var(--accent-line)" fillOpacity="0.7" />
        <circle cx="401" cy="18" r="1.6" fill="var(--accent-line)" fillOpacity="0.7" />
      </svg>
    </div>
  );
}

/**
 * 2. Minimalist Botanical / Geometric Stationery Corner Flourishes
 * Used sparingly ONLY on featured editorial frames & the Save-the-Date invitation card.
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
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="absolute top-0 left-0 w-7 h-7"
      >
        <path
          d="M 1 28 L 1 6 Q 1 1 6 1 L 28 1"
          stroke="var(--accent-line)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M 5 11 C 5 7, 7 5, 11 5"
          stroke="var(--accent-line)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <circle cx="3.5" cy="3.5" r="1.2" fill="var(--accent-line)" />
      </svg>

      {/* Top-Right */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="absolute top-0 right-0 w-7 h-7 -scale-x-100"
      >
        <path
          d="M 1 28 L 1 6 Q 1 1 6 1 L 28 1"
          stroke="var(--accent-line)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M 5 11 C 5 7, 7 5, 11 5"
          stroke="var(--accent-line)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <circle cx="3.5" cy="3.5" r="1.2" fill="var(--accent-line)" />
      </svg>

      {/* Bottom-Left */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="absolute bottom-0 left-0 w-7 h-7 -scale-y-100"
      >
        <path
          d="M 1 28 L 1 6 Q 1 1 6 1 L 28 1"
          stroke="var(--accent-line)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M 5 11 C 5 7, 7 5, 11 5"
          stroke="var(--accent-line)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <circle cx="3.5" cy="3.5" r="1.2" fill="var(--accent-line)" />
      </svg>

      {/* Bottom-Right */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="absolute bottom-0 right-0 w-7 h-7 -scale-x-100 -scale-y-100"
      >
        <path
          d="M 1 28 L 1 6 Q 1 1 6 1 L 28 1"
          stroke="var(--accent-line)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M 5 11 C 5 7, 7 5, 11 5"
          stroke="var(--accent-line)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <circle cx="3.5" cy="3.5" r="1.2" fill="var(--accent-line)" />
      </svg>
    </div>
  );
}

/**
 * 3. Arched Portrait SVG Trace + Acoustic Microphone Cue Flourish
 * Traces the Hero portrait in a 1.25px Champagne Gold line and emits a subtle soundwave
 * near her microphone that visually initiates the page's Story Thread.
 */
export function ArchedPortraitOverlay() {
  return (
    <svg
      viewBox="0 0 420 560"
      fill="none"
      className="pointer-events-none absolute -inset-3 sm:-inset-4 w-[calc(100%+1.5rem)] sm:w-[calc(100%+2rem)] h-[calc(100%+1.5rem)] sm:h-[calc(100%+2rem)] z-20 overflow-visible"
      aria-hidden="true"
    >
      {/* Outer delicate arched frame trace */}
      <motion.path
        d="M 14 544 L 14 212 C 14 96, 102 10, 210 10 C 318 10, 406 96, 406 212 L 406 544 Q 406 550 400 550 L 20 550 Q 14 550 14 544 Z"
        stroke="var(--accent-line)"
        strokeWidth="1.25"
        strokeOpacity="0.82"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />

      {/* Secondary whisper-thin inner offset crown arc */}
      <motion.path
        d="M 38 190 C 46 98, 120 26, 210 26 C 300 26, 374 98, 382 190"
        stroke="var(--accent-line)"
        strokeWidth="0.85"
        strokeOpacity="0.42"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
      />

      {/* Subtle soundwave thread starting near microphone level on left edge */}
      <motion.path
        d="M 14 276 C -2 276, -6 266, -12 266 C -18 266, -21 286, -27 286 C -33 286, -36 260, -42 260 C -48 260, -52 292, -58 292 C -64 292, -68 276, -82 276"
        stroke="var(--accent-line)"
        strokeWidth="1.2"
        strokeOpacity="0.72"
        strokeLinecap="round"
        className="hidden lg:block"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
      />

      {/* Minimal crown botanical diamond */}
      <motion.path
        d="M 210 2 L 214 10 L 210 18 L 206 10 Z"
        fill="#FAF8F5"
        stroke="var(--accent-line)"
        strokeWidth="1.1"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      />
    </svg>
  );
}

/**
 * 4. Clean Fine-Line Instagram Mark (since lucide-react v1+ omits brand logos)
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
      strokeWidth="1.75"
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

